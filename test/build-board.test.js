const test = require("node:test"), assert = require("node:assert");
const { SEGMENTS, FORCES, STRAITS, SHORTS } = require("../engine/universe.js");
const { buildBoard } = require("../scripts/build-board.js");

// Made-up prices and ship counts for every weekday from 2023, moved by a seeded generator.
function madeUp() {
  let s = 5;
  const u = () => (s = (s * 48271) % 2147483647) / 2147483647, dates = [], prices = {}, ships = {};
  for (let t = Date.UTC(2023, 0, 2); dates.length < 700; t += 86400000) if (![0, 6].includes(new Date(t).getUTCDay())) dates.push(new Date(t).toISOString().slice(0, 10));
  for (const id of ["SPY", ...FORCES.map(f => f.id), ...Object.values(SEGMENTS).flatMap(x => x.members)]) { let p = 100; prices[id] = dates.map(d => [d, (p *= 0.98 + 0.04 * u()), p]); }
  for (const name of STRAITS) ships[name] = dates.map(d => [d, Math.round(40 + 20 * u()), 5]);
  const shorts = [{ isin: Object.keys(SHORTS)[0], events: [{ date: `${dates[699]}T00:00:00`, shortPercent: 0.9 }, { date: `${dates[600]}T00:00:00`, shortPercent: 0.6 }] }];
  return { prices, ships, shorts, downloaded: { today: dates[699], problems: [] } };
}

test("the board has every force, segment and strait, and each split adds up", () => {
  const input = madeUp(), b = buildBoard(input);
  assert.deepEqual([b.forces.length, b.segments.length, b.straits.length], [FORCES.length, 4, STRAITS.length]);
  assert.equal(b.day, input.downloaded.today); assert.equal(b.monthAgo, input.prices.SPY[679][0]);
  for (const s of b.segments) assert.ok(Math.abs(s.split.market + (s.split.freight ?? 0) + s.split.rest - s.change) < 3e-4);
  assert.deepEqual([b.shorts[0].now, b.shorts[0].before], [0.9, 0.6]);
  assert.ok(b.history.tankers.SPY.at(-1)[1] === b.segments[0].links.SPY.move);
});

test("prices after the newest US trading day do not change the board", () => {
  const a = madeUp(), later = madeUp();
  later.prices.FRO.push(["2030-01-01", 1, 1]); later.prices["^VIX"].push(["2030-01-01", 99, 99]);
  const same = b => JSON.stringify([b.segments, b.history, b.forces.map(f => [f.change, f.rank])]);
  assert.equal(same(buildBoard(later)), same(buildBoard(a)));
});
