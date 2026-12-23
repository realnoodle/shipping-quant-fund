// Downloads everything on the macro map into data/raw/, which git ignores. Run: node scripts/download.js
// Behind a proxy: NODE_USE_ENV_PROXY=1 node scripts/download.js
const fs = require("node:fs"), path = require("node:path");
const { SEGMENTS, OSLO, STARTS, KNOWN_GAPS, FORCES, STRAITS } = require("../engine/universe.js");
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

// [[date, close, close adjusted for dividends and splits], ...]. Dates are those of the exchange's own time zone,
// summer time included. The last row of a day wins: the first can be an earlier session.
function tidyYahoo(result) {
  const close = result.indicators.quote[0].close, adj = result.indicators.adjclose?.[0].adjclose ?? close, days = new Map();
  const local = new Intl.DateTimeFormat("en-CA", { timeZone: result.meta.exchangeTimezoneName, year: "numeric", month: "2-digit", day: "2-digit" });
  result.timestamp.forEach((s, i) => {
    if (close[i] == null || adj[i] == null) return;
    days.set(local.format(new Date(s * 1000)), [close[i], adj[i]]);
  });
  return [...days].map(([d, v]) => [d, ...v]);
}

// Finished days at the end of the series that Yahoo lists without a close. It can fill them in hours later.
function lateCloses(result, today) {
  const close = result.indicators.quote[0].close, out = [];
  const local = new Intl.DateTimeFormat("en-CA", { timeZone: result.meta.exchangeTimezoneName, year: "numeric", month: "2-digit", day: "2-digit" });
  for (let i = close.length - 1; i >= 0 && close[i] == null; i--) out.unshift(local.format(new Date(result.timestamp[i] * 1000)));
  return out.filter(d => d < today).map(d => `no close yet for ${d}, download again later`);
}

const count = text => (text === undefined || text.trim() === "" ? NaN : Number(text)); // a blank is missing, not zero

async function yahoo(ticker) {
  const end = Math.floor(Date.now() / 1000);
  const r = await get(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?period1=${START}&period2=${end}&interval=1d`);
  return (await r.json()).chart.result[0];
}

async function main() {
  fs.mkdirSync(RAW, { recursive: true });
  const today = new Date().toISOString().slice(0, 10), problems = [], known = [];
  const note = (name, list) => list.forEach(p => problems.push(`${name}: ${p}`));

  const tickers = [...new Set(["SPY", "FRO.OL", "NOK=X", ...Object.values(SEGMENTS).flatMap(s => s.members), ...FORCES.map(f => f.id), ...OSLO.map(o => o.id)])], prices = {};
  for (const t of tickers) {
    const result = await yahoo(t);
    note(t, lateCloses(result, today));
    prices[t] = tidyYahoo(result).filter(r => r[0] >= (STARTS[t] ?? ""));
    const tradingDays = prices[t.endsWith(".OL") ? "FRO.OL" : "SPY"].map(r => r[0]), accepted = (KNOWN_GAPS[t] ?? []).map(d => `missing trading day ${d}`);
    const found = checkSeries(prices[t], { today, tradingDays, maxSame: 9 });
    note(t, found.filter(p => !accepted.includes(p)));
    known.push(...found.filter(p => accepted.includes(p)).map(p => `${t}: ${p}`));
  }
  fs.writeFileSync(path.join(RAW, "prices.json"), JSON.stringify(prices));

  // DataHub's copy of IMF PortWatch. IMF terms allow copying with credit, and ask people not to bulk-download from PortWatch itself.
  const csv = await (await get("https://raw.githubusercontent.com/datasets/shipping-chokepoints/main/data/daily.csv")).text();
  const [head, ...lines] = csv.trim().split(/\r?\n/), names = head.split(","), at = n => names.indexOf(n);
  const ships = {};
  for (const line of lines) {
    const c = line.split(","), strait = c[at("chokepoint")];
    if (STRAITS.includes(strait)) (ships[strait] ??= []).push([c[at("date")], count(c[at("total_ships")]), count(c[at("tanker_ships")])]);
  }
  for (const s of STRAITS) {
    (ships[s] ??= []).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    note(s, checkSeries(ships[s], { today, maxGapDays: 1, maxAgeDays: 21 }));
  }
  fs.writeFileSync(path.join(RAW, "ships.json"), JSON.stringify(ships));

  const shorts = await (await get("https://ssr.finanstilsynet.no/api/v2/instruments")).json();
  fs.writeFileSync(path.join(RAW, "shorts.json"), JSON.stringify(shorts));
  fs.writeFileSync(path.join(RAW, "downloaded.json"), JSON.stringify({ today, problems, known }));
  console.log(`${tickers.length} price series, ${STRAITS.length} straits, ${shorts.length} companies with short positions.`);
  console.log(`${known.length} accepted gaps${known.length ? `: ${known.join("; ")}` : ""}.`);
  if (problems.length) process.exitCode = 1;
  console.log(problems.length ? `Problems:\n${problems.join("\n")}` : "No problems found.");
}
if (require.main === module) main();
module.exports = { tidyYahoo, lateCloses, count };
