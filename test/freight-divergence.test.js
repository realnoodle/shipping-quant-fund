// All prices here are made up.
const test = require("node:test"), assert = require("node:assert");
const { SHARES, buildTable, signalAt, holdingReturn, runRule, compare, verdict, summarise } = require("../ideas/001-freight-divergence/divergence.js");
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-12, `${a} vs ${b}`);
const table = (n, px) => ({ dates: Array.from({ length: n }, (_, i) => "d" + i), px: Object.fromEntries(["BDRY", ...SHARES].map(s => [s, px[s] ?? Array(n).fill(100)])) });

// Weekdays with made-up random prices, repeatable from the seed.
function random(seed, end = "2019-12-31") {
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, series = Object.fromEntries(["BDRY", ...SHARES].map(s => [s, {}]));
  for (const s of Object.keys(series)) for (let t = Date.UTC(2018, 2, 1), p = 50; ; t += 864e5) {
    const d = new Date(t).toISOString().slice(0, 10);
    if (d > end) break;
    if (new Date(t).getUTCDay() % 6) series[s][d] = p *= 1 + (rnd() - .5) / 10;
  }
  return series;
}

test("the signal needs freight strictly up and shares flat or down", () => {
  const at = (fund, share) => signalAt(table(2, { BDRY: [100, fund], ...Object.fromEntries(SHARES.map(s => [s, [100, share]])) }), 0, 1).on;
  assert.deepEqual([at(101, 99), at(101, 100), at(100, 99), at(99, 99), at(101, 101)], [true, true, false, false, false]);
});

test("prices after the signal day cannot change the signal, and the expiry close is not the entry price", () => {
  const data = buildTable(random(7), "2019-12-31"), before = runRule(data);
  assert.ok(before.months.some(m => m.on) && before.months.some(m => !m.on));
  for (const m of before.months) {
    const i = data.dates.indexOf(m.date), later = structuredClone(data);
    for (const p of Object.values(later.px)) for (let j = i + 1; j < p.length; j++) p[j] = 1 + (j * 37) % 11;
    const a = runRule(later).months.find(x => x.date === m.date);
    assert.deepEqual([a.F, a.S, a.on], [m.F, m.S, m.on]);
    assert.equal(m.entry, data.dates[i + 1]);
    const same = structuredClone(data); // the return must ignore the signal day's own close
    for (const s of SHARES) same.px[s][i] *= 1.5;
    near(runRule(same).months.find(x => x.date === m.date).ret, m.ret);
  }
});

test("prices after the decision date are refused, and dates before the start are dropped", () => {
  assert.throws(() => buildTable(random(7), "2019-12-30"), /after 2019-12-30/);
  assert.equal(buildTable(random(7), "2019-12-31").dates[0], "2018-03-22");
});

test("the calendar gives the 102 months that the idea states", () => {
  const { firstExpiry, months, untested } = runRule(buildTable(random(3, "2026-12-18"), "2026-12-18"));
  assert.equal(firstExpiry, "2018-04-20");
  assert.equal(months.length, 102);
  assert.equal(months[0].date, "2018-05-18");
  assert.deepEqual([months.at(-1).date, months.at(-1).entry, months.at(-1).exit], ["2026-10-16", "2026-10-19", "2026-11-23"]);
  assert.deepEqual(untested.map(m => m.date), ["2026-11-20", "2026-12-18"]);
});

test("basket return by hand", () => {
  const h = holdingReturn(table(3, { SBLK: [1, 10, 11], GNK: [1, 10, 9], SB: [1, 10, 12], DSX: [1, 10, 10] }), SHARES, 1, 2);
  near(h.ret, .05);
});

test("missing fund and share prices at an expiry", () => {
  const x = NaN;
  assert.equal(signalAt(table(6, { BDRY: [90, 100, x, x, x, 110] }), 4, 5).F, .10000000000000009); // three dates back
  assert.ok(signalAt(table(6, { BDRY: [100, x, x, x, x, 110] }), 4, 5).excluded); // four is too far
  assert.deepEqual(signalAt(table(2, { SB: [x, 100] }), 0, 1).shares, ["SBLK", "GNK", "DSX"]);
  assert.ok(signalAt(table(2, { SB: [x, 100], DSX: [100, x] }), 0, 1).excluded);
});

test("missing prices on the entry and exit dates", () => {
  const x = NaN, one = (p, a, b) => holdingReturn(table(p.length, { SB: p }), ["SB"], a, b);
  near(one([x, x, 10, 11], 0, 3).ret, .1);                             // bought two dates later
  assert.ok(Number.isNaN(one([x, x, x, x, x, x, 10, 11], 0, 7).ret));  // six dates later is too late
  near(one([10, 12, x, 13], 0, 2).ret, .3);                            // sold one date later
  near(one([10, 12, x, x], 0, 2).ret, .2);                             // never trades again: last close before
});

test("the t value, the verdict and the cost", () => {
  const c = compare([1, 2, 3], [0, 0, 1, 1]); // variances 1 and 1/3
  near(c.t, 1.5 / Math.sqrt(1 / 3 + 1 / 12));
  assert.deepEqual([verdict({ n: 11, t: 9 }), verdict({ n: 12, t: 2 }), verdict({ n: 12, t: 1.99 })], ["Not enough evidence", "Passed", "Failed"]);
  const month = (on, ret) => ({ on, ret, each: Object.fromEntries(SHARES.map(s => [s, ret])) });
  const s = summarise([month(true, .1), month(true, .02), month(false, .03), month(false, .05)]);
  near(s.main.A, .05); near(s.main.B, .04); near(s.hold.mean, .05); near(s.beforeCosts.A, .06); assert.equal(s.gained, 2);
});
