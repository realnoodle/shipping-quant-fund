// Downloads daily prices up to the decision date into data/raw/, which git ignores. Prints coverage only, no returns.
// Behind a proxy: NODE_USE_ENV_PROXY=1 node ideas/001-freight-divergence/download.js
const fs = require("node:fs"), path = require("node:path");
const { FUND, SHARES } = require("./divergence.js");
const END = "2026-12-18", dir = path.join(__dirname, "../../data/raw/001-freight-divergence");
const day = (t, zone) => new Date(t * 1000).toLocaleDateString("en-CA", { timeZone: zone });

(async () => {
  fs.mkdirSync(dir, { recursive: true });
  for (const s of [FUND, ...SHARES]) {
    const from = Date.UTC(2018, 2, 1) / 1000, to = Date.parse(END + "T23:59:59Z") / 1000;
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${s}?period1=${from}&period2=${to}&interval=1d&events=div%2Csplit`;
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`${s}: HTTP ${res.status}`);
    const r = (await res.json()).chart.result[0], zone = r.meta.exchangeTimezoneName;
    // The answer also carries today's price. Only the daily rows up to END are kept.
    const rows = r.timestamp.map((t, i) => ({ date: day(t, zone), close: r.indicators.quote[0].close[i], adj: r.indicators.adjclose[0].adjclose[i], volume: r.indicators.quote[0].volume[i] })).filter(x => x.date <= END);
    if (new Set(rows.map(x => x.date)).size !== rows.length) throw new Error(`${s}: a date appears twice`);
    const ev = k => Object.values(r.events?.[k] ?? {}).map(x => ({ ...x, date: day(x.date, zone) })).filter(x => x.date <= END);
    const out = { symbol: s, name: r.meta.longName, currency: r.meta.currency, exchange: r.meta.fullExchangeName, firstTrade: day(r.meta.firstTradeDate, zone), rows, dividends: ev("dividends"), splits: ev("splits") };
    fs.writeFileSync(path.join(dir, s + ".json"), JSON.stringify(out));
    console.log(`${s} (${out.name}, ${out.exchange}, ${out.currency}): ${rows.length} rows, ${rows[0].date} to ${rows.at(-1).date}, first trade ${out.firstTrade}, ` +
      `${rows.filter(x => !(x.adj > 0)).length} without adjusted close, ${rows.filter(x => !(x.volume > 0)).length} without volume, ${out.dividends.length} dividends, splits: ${out.splits.map(x => x.date + " " + x.splitRatio).join(", ") || "none"}`);
  }
})().catch(e => { console.error(e.message); process.exitCode = 1; });
