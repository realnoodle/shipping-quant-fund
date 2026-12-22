// Idea 1: buy dry bulk shares when the freight fund rose over the past month and the shares did not. Calculations only.
// data = { dates: [sorted trading dates], px: { BDRY: [...], SBLK: [...], ... } }, one price per date. A missing price is NaN.
const { expiryRows } = require("../../engine/calendar.js");
const FUND = "BDRY", SHARES = ["SBLK", "GNK", "SB", "DSX"];
const START = "2018-03-22", COST = 0.01; // 0.5% to buy and 0.5% to sell
const ok = p => Number.isFinite(p) && p > 0;
const mean = x => x.reduce((s, v) => s + v, 0) / x.length;
const sd = x => { const m = mean(x); return Math.sqrt(x.reduce((s, v) => s + (v - m) ** 2, 0) / (x.length - 1)); };

// Trading dates are those with a close for at least one share. Refuses any price after the decision date.
function buildTable(series, end) { // series: { SYM: { date: price } }
  for (const [s, p] of Object.entries(series)) for (const d of Object.keys(p)) if (d > end) throw new Error(`${s} has a price after ${end}: ${d}`);
  const dates = [...new Set(SHARES.flatMap(s => Object.keys(series[s]).filter(d => ok(series[s][d]))))].filter(d => d >= START).sort();
  return { dates, px: Object.fromEntries([FUND, ...SHARES].map(s => [s, dates.map(d => ok(series[s][d]) ? series[s][d] : NaN)])) };
}

// First usable row in the list, or -1.
const firstOk = (p, rows) => rows.find(i => i >= 0 && i < p.length && ok(p[i])) ?? -1;

// The signal at the close of row `now`, compared with row `prev`. Reads nothing after `now`.
function signalAt({ dates, px }, prev, now) {
  const notes = [], fund = [prev, now].map(i => {
    const j = firstOk(px[FUND], [i, i - 1, i - 2, i - 3]);
    if (j !== i) notes.push(`${FUND} missing on ${dates[i]}, ${j < 0 ? "no close in the three dates before" : "used " + dates[j]}`);
    return j;
  });
  const shares = SHARES.filter(s => ok(px[s][prev]) && ok(px[s][now]));
  for (const s of SHARES) if (!shares.includes(s)) notes.push(`${s} missing at ${dates[prev]} or ${dates[now]}, left out`);
  if (fund.includes(-1) || shares.length < 3) return { date: dates[now], excluded: true, notes };
  const F = px[FUND][fund[1]] / px[FUND][fund[0]] - 1, S = mean(shares.map(s => px[s][now] / px[s][prev] - 1));
  return { date: dates[now], F, S, on: F > 0 && S <= 0, shares, notes };
}

// Basket return from the close of row `entry` to the close of row `exit`, before costs.
function holdingReturn({ dates, px }, shares, entry, exit) {
  const notes = [], each = {}, after = i => [0, 1, 2, 3, 4, 5].map(n => i + n);
  for (const s of shares) {
    const a = firstOk(px[s], after(entry));
    if (a < 0) { notes.push(`${s} could not be bought on ${dates[entry]}, left out of the basket`); continue; }
    if (a !== entry) notes.push(`${s} bought on ${dates[a]} instead of ${dates[entry]}`);
    let b = firstOk(px[s], after(exit));
    if (b < 0) for (b = exit - 1; !ok(px[s][b]);) b--;
    if (b !== exit) notes.push(`${s} sold on ${dates[b]} instead of ${dates[exit]}`);
    each[s] = px[s][b] / px[s][a] - 1;
  }
  const r = Object.values(each);
  return { ret: r.length ? mean(r) : NaN, each, notes };
}

// Every month whose exit falls inside the data, plus the signals that cannot be tested yet.
function runRule(data) {
  const E = expiryRows(data.dates), months = [], excluded = [], untested = [];
  for (let k = 1; k < E.length; k++) {
    const sig = signalAt(data, E[k - 1], E[k]);
    if (k + 1 >= E.length || E[k + 1] + 1 >= data.dates.length) { untested.push(sig); continue; }
    if (sig.excluded) { excluded.push(sig); continue; }
    const entry = E[k] + 1, exit = E[k + 1] + 1, h = holdingReturn(data, sig.shares, entry, exit);
    const m = { ...sig, entry: data.dates[entry], exit: data.dates[exit], ret: h.ret, each: h.each, notes: [...sig.notes, ...h.notes] };
    (Number.isFinite(h.ret) ? months : excluded).push(m);
  }
  return { firstExpiry: data.dates[E[0]], months, excluded, untested };
}

// t = (A - B) / sqrt(a^2/n + b^2/m)
function compare(on, off) {
  const A = mean(on), B = mean(off), a = sd(on), b = sd(off), n = on.length, m = off.length, se = Math.sqrt(a * a / n + b * b / m);
  return { A, B, a, b, n, m, se, t: (A - B) / se };
}
const verdict = ({ n, t }) => n < 12 ? "Not enough evidence" : t >= 2 ? "Passed" : "Failed";

function summarise(months) {
  const on = months.filter(m => m.on), off = months.filter(m => !m.on), all = months.map(m => m.ret), net = on.map(m => m.ret - COST);
  const main = compare(net, off.map(m => m.ret)), best = net.indexOf(Math.max(...net));
  const perShare = Object.fromEntries(SHARES.map(s => {
    const pick = (x, c) => x.filter(m => s in m.each).map(m => m.each[s] - c);
    return [s, compare(pick(on, COST), pick(off, 0))];
  }));
  return {
    main, verdict: verdict(main), beforeCosts: compare(on.map(m => m.ret), off.map(m => m.ret)),
    hold: { mean: mean(all), sd: sd(all), n: all.length }, everyMonth: { mean: mean(all) - COST, n: all.length },
    gained: net.filter(r => r > 0).length, worst: on[net.indexOf(Math.min(...net))], best: on[best],
    withoutBest: compare(net.filter((_, i) => i !== best), off.map(m => m.ret)), perShare
  };
}
module.exports = { FUND, SHARES, COST, buildTable, signalAt, holdingReturn, runRule, compare, verdict, summarise };
