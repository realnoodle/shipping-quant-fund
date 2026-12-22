// Recomputes the figures under "What we know so far" in the README from data/raw/. Run after scripts/download.js: node scripts/findings.js
// Weeks end on Fridays and use simple returns. A segment's week is the equal-weight average of its members' weeks.
const fs = require("node:fs"), path = require("node:path");
const { SEGMENTS } = require("../engine/universe.js");
const { regress } = require("../engine/macro.js");
const GENERAL = ["SPY", "BZ=F", "FXI", "HG=F", "DX-Y.NYB", "^TNX"], END = "2026-12-18";

// Last value of each Monday-to-Sunday week, keyed by that week's Friday.
function fridays(rows) {
  const out = new Map();
  for (const [d, , adjusted] of rows) {
    const t = Date.parse(d), w = (new Date(t).getUTCDay() + 6) % 7; // Monday is 0
    out.set(new Date(t + (4 - w) * 86400000).toISOString().slice(0, 10), adjusted);
  }
  return out;
}

// Change from each Friday to the next: simple return, or points when diff is true. Weeks without both values are left out.
function changes(weeks, diff = false) {
  const out = new Map();
  for (const [f, v] of weeks) {
    const before = weeks.get(new Date(Date.parse(f) - 7 * 86400000).toISOString().slice(0, 10));
    if (before !== undefined) out.set(f, diff ? v - before : v / before - 1);
  }
  return out;
}

function average(list) {
  const out = new Map();
  for (const f of [...new Set(list.flatMap(m => [...m.keys()]))].sort()) {
    const v = list.filter(m => m.has(f)).map(m => m.get(f));
    out.set(f, v.reduce((a, b) => a + b, 0) / v.length);
  }
  return out;
}

function findings(prices) {
  const week = t => changes(fridays(prices[t]), t === "^TNX");
  const seg = Object.fromEntries(Object.entries(SEGMENTS).map(([k, s]) => [k, average(s.members.map(week))]));
  // Share of the weekly variation in y that the drivers explain together, over the weeks when all of `need` exist.
  const fit = (y, drivers, from, need = drivers) => {
    const xs = drivers.map(week), must = need.map(week), days = [...y.keys()].filter(d => d >= from && d <= END && must.every(m => m.has(d)));
    const r = regress(days.map(d => y.get(d)), xs.map(x => days.map(d => x.get(d) ?? NaN)));
    return { r2: r.r2, weeks: r.n };
  };
  const growth = (m, after, to) => [...m].filter(([d]) => d > after && d <= to).reduce((g, [, r]) => g * (1 + r), 1) - 1;
  const linked = (id, fund) => ({ all: fit(seg[id], GENERAL, "2015-01-01"), without: fit(seg[id], GENERAL, "2015-01-01", [...GENERAL, fund]), with: fit(seg[id], [...GENERAL, fund], "2015-01-01") });
  const both = [...seg.tankers.keys()].filter(d => d >= "2019-01-01" && d <= END);
  const pair = regress(both.map(d => seg.tankers.get(d)), [both.map(d => seg.dryBulk.get(d))]);
  return {
    tankers: linked("tankers", "BWET"), dryBulk: linked("dryBulk", "BDRY"),
    correlation: { value: Math.sign(pair.beta[1]) * Math.sqrt(pair.r2), weeks: pair.n },
    redSea: { tankers: growth(seg.tankers, "2023-12-15", "2024-01-26") },
    hormuz: { tankers: growth(seg.tankers, "2026-02-20", "2026-03-13"), oil: growth(week("BZ=F"), "2026-02-20", "2026-03-13") },
  };
}

if (require.main === module) {
  const f = findings(JSON.parse(fs.readFileSync(path.join(__dirname, "../data/raw/prices.json"), "utf8")));
  console.log(JSON.stringify(f, (k, v) => (typeof v === "number" ? Number(v.toFixed(4)) : v), 2));
}
module.exports = { fridays, changes, average };
