const test = require("node:test"), assert = require("node:assert");
const { bsm } = require("../options-lab/options-engine.js");
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);

test("zero volatility gives finite values that match the limit and put-call parity", () => {
  const T = .5, r = .05, q = .02;
  for (const K of [80, 100, 120]) {
    const [c, p] = ["C", "P"].map(type => bsm(type, 100, K, T, r, q, 0));
    near(c.price - p.price, 100 * Math.exp(-q * T) - K * Math.exp(-r * T), 1e-12, "parity");
    for (const type of ["C", "P"]) {
      const zero = bsm(type, 100, K, T, r, q, 0), tiny = bsm(type, 100, K, T, r, q, 1e-4);
      for (const k of ["price", "delta", "gamma", "theta", "vega", "rho", "itm"]) near(zero[k], tiny[k], 1e-6, `${type}${K} ${k}`);
    }
  }
});

test("zero volatility with the forward exactly at the strike is worth nothing", () => {
  for (const type of ["C", "P"]) for (const [k, x] of Object.entries(bsm(type, 100, 100, 1, 0, 0, 0))) assert.ok(x === 0, `${type} ${k} ${x}`);
});
