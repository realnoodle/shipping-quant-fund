// All series here are made up.
const test = require("node:test"), assert = require("node:assert");
const { align, basket, weekly, unusual, regress, link, rolling, split } = require("../engine/macro.js");
const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} is not ${b}`);
function noise(seed) { // seeded normal numbers
  let s = seed;
  const u = () => ((s = (s * 48271) % 2147483647) / 2147483647);
  return () => Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u());
}

test("align uses the newest earlier value and drops old ones", () => {
  assert.deepEqual(align([["2024-01-02", 1], ["2024-01-04", 2]], ["2024-01-01", "2024-01-02", "2024-01-03", "2024-01-05", "2024-01-12"]), [NaN, 1, 1, 2, NaN]);
});

test("a basket averages returns and lets a member join late", () => {
  const b = basket([[10, 11, 11], [NaN, 50, 60]]);
  near(b[1], 1.1); near(b[2], 1.1 * 1.1);
});

test("weeks do not overlap, end on the newest day and add up", () => {
  const p = Array.from({ length: 21 }, (_, i) => 100 + i * i), w = weekly(p);
  assert.equal(w.length, 4);
  near(w.reduce((a, b) => a + b), Math.log(p[20] / p[0]));
  assert.deepEqual(weekly([1, 0, 0, 0, 0, 4], true), [3]);
});

test("unusual ranks the size of a change against earlier ones only", () => {
  const u = unusual([100, 101, 100, 102, 100, 90], 1);
  near(u.change, -0.1); assert.equal(u.rank, 1); assert.equal(u.days, 4);
  assert.equal(unusual([1, 2, 4, 4.5], 1).rank, 0);
  const none = unusual([1, 2, 4, NaN], 1);
  assert.ok(Number.isNaN(none.change) && Number.isNaN(none.rank));
});

test("regression matches the closed formula for one driver, and recovers known numbers for two", () => {
  const g = noise(7), a = Array.from({ length: 400 }, g), b = Array.from({ length: 400 }, g), y = a.map((x, i) => 0.5 * x - 2 * b[i] + 0.1 * g());
  const mean = v => v.reduce((s, x) => s + x, 0) / v.length, ma = mean(a), my = mean(y);
  const slope = a.reduce((s, x, i) => s + (x - ma) * (y[i] - my), 0) / a.reduce((s, x) => s + (x - ma) ** 2, 0);
  near(regress(y, [a]).beta[1], slope);
  const r = regress(y, [a, b]);
  near(r.beta[1], 0.5, 0.02); near(r.beta[2], -2, 0.02);
  near(r.se[1], 0.1 / Math.sqrt(400), 0.001); // the usual formula, since the noise here is even
  assert.equal(regress(a, [a.map(() => 3)]), null);
});

test("link finds a real relationship and a change in it, and does not use later weeks", () => {
  const g = noise(11), f = Array.from({ length: 208 }, () => 0.03 * g()), s = f.map((x, i) => (i < 104 ? -1 : 1) * x + 0.01 * g());
  const l = link(s, f);
  assert.ok(l.clear && l.changed && l.move > 0 && l.before < 0);
  assert.deepEqual(link([...s, 9, -9], [...f, 5, 5], 208), l);
  assert.equal(link(s.slice(0, 50), f.slice(0, 50)), null);
  const r = rolling(s, f);
  assert.ok(r[0].beta < 0 && r.at(-1).beta > 0 && r.at(-1).weeksAgo === 0);
});

test("the split adds up and its sensitivities ignore the month being explained", () => {
  const g = noise(3), m = Array.from({ length: 108 }, () => 0.02 * g()), fr = Array.from({ length: 108 }, () => 0.05 * g());
  const s = m.map((x, i) => 1.5 * x + 0.4 * fr[i]);
  const clean = split(s, { market: m, freight: fr });
  near(clean.betas.market, 1.5, 1e-6); near(clean.betas.freight, 0.4, 1e-6); near(clean.rest, 0, 1e-6);
  const shock = s.slice(); shock[107] += 0.2;
  const hit = split(shock, { market: m, freight: fr });
  near(hit.betas.market, clean.betas.market); assert.ok(hit.rest > 0.15);
  near(hit.parts.market + hit.parts.freight + hit.rest, hit.total);
});
