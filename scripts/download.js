// Downloads everything on the macro map into data/raw/, which git ignores. Run: node scripts/download.js
// Behind a proxy: NODE_USE_ENV_PROXY=1 node scripts/download.js
const fs = require("node:fs"), path = require("node:path");
const { SEGMENTS, FORCES, STRAITS } = require("../engine/universe.js");
const { checkSeries } = require("../engine/checks.js");
const RAW = path.join(__dirname, "../data/raw");
const START = Date.UTC(2015, 0, 1) / 1000;

async function get(url) {
  for (let tries = 1; ; tries++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r;
    } catch (e) {
      if (tries === 3) throw new Error(`${url}: ${e.message}`);
      await new Promise(done => setTimeout(done, 2000 * tries));
    }
  }
}

// [[date, close, close adjusted for dividends and splits], ...]. The last row of a day wins: the first can be an earlier session.
function tidyYahoo(result) {
  const close = result.indicators.quote[0].close, adj = result.indicators.adjclose?.[0].adjclose ?? close, days = new Map();
  result.timestamp.forEach((s, i) => {
    if (close[i] == null || adj[i] == null) return;
    days.set(new Date((s + result.meta.gmtoffset) * 1000).toISOString().slice(0, 10), [close[i], adj[i]]);
  });
  return [...days].map(([d, v]) => [d, ...v]);
}

async function yahoo(ticker) {
  const end = Math.floor(Date.now() / 1000);
  const r = await get(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?period1=${START}&period2=${end}&interval=1d`);
  return tidyYahoo((await r.json()).chart.result[0]);
}

async function main() {
  fs.mkdirSync(RAW, { recursive: true });
  const today = new Date().toISOString().slice(0, 10), problems = [];
  const note = (name, list) => list.forEach(p => problems.push(`${name}: ${p}`));

  const tickers = [...new Set([...Object.values(SEGMENTS).flatMap(s => s.members), ...FORCES.map(f => f.id)])], prices = {};
  for (const t of tickers) {
    prices[t] = await yahoo(t);
    note(t, checkSeries(prices[t], { today }));
  }
  fs.writeFileSync(path.join(RAW, "prices.json"), JSON.stringify(prices));

  // DataHub's copy of IMF PortWatch. IMF terms allow copying with credit, and ask people not to bulk-download from PortWatch itself.
  const csv = await (await get("https://raw.githubusercontent.com/datasets/shipping-chokepoints/main/data/daily.csv")).text();
  const [head, ...lines] = csv.trim().split(/\r?\n/), names = head.split(","), at = n => names.indexOf(n);
  const ships = {};
  for (const line of lines) {
    const c = line.split(","), strait = c[at("chokepoint")];
    if (STRAITS.includes(strait)) (ships[strait] ??= []).push([c[at("date")], Number(c[at("total_ships")]), Number(c[at("tanker_ships")])]);
  }
  for (const s of STRAITS) {
    (ships[s] ??= []).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    note(s, checkSeries(ships[s], { today, maxGapDays: 1, maxAgeDays: 21 }));
  }
  fs.writeFileSync(path.join(RAW, "ships.json"), JSON.stringify(ships));

  const shorts = await (await get("https://ssr.finanstilsynet.no/api/v2/instruments")).json();
  fs.writeFileSync(path.join(RAW, "shorts.json"), JSON.stringify(shorts));
  fs.writeFileSync(path.join(RAW, "downloaded.json"), JSON.stringify({ today, problems }));
  console.log(`${tickers.length} price series, ${STRAITS.length} straits, ${shorts.length} companies with short positions.`);
  console.log(problems.length ? `Problems:\n${problems.join("\n")}` : "No problems found.");
}
if (require.main === module) main();
module.exports = { tidyYahoo };
