const test = require("node:test"), assert = require("node:assert");
const { thirdFriday, expiryRows } = require("../engine/calendar.js");

test("third Fridays", () => {
  assert.equal(thirdFriday(2022, 12), "2022-12-16");
  assert.equal(thirdFriday(2019, 2), "2019-02-15");
  assert.equal(thirdFriday(2020, 5), "2020-05-15");
  assert.equal(thirdFriday(2021, 10), "2021-10-15");
});

test("one expiry a month, moved earlier for Good Friday", () => {
  // Every weekday from 1990 to 2022, without the Good Fridays that fall on a third Friday.
  const closed = new Set(["1992-04-17", "2000-04-21", "2003-04-18", "2008-03-21", "2014-04-18", "2019-04-19", "2022-04-15"]), dates = [];
  for (let t = Date.UTC(1990, 0, 1); t <= Date.UTC(2022, 11, 30); t += 864e5) {
    const d = new Date(t), day = d.toISOString().slice(0, 10);
    if (d.getUTCDay() % 6 && !closed.has(day)) dates.push(day);
  }
  const days = expiryRows(dates).map(i => dates[i]);
  assert.equal(days.length, 396);
  assert.equal(new Set(days.map(d => d.slice(0, 7))).size, 396);
  assert.deepEqual(days.filter(d => new Date(d).getUTCDay() !== 5),
    ["1992-04-16", "2000-04-20", "2003-04-17", "2008-03-20", "2014-04-17", "2019-04-18", "2022-04-14"]);
});

test("a month the data does not fully reach is left out", () => {
  assert.deepEqual(expiryRows(["2022-11-17", "2022-11-18", "2022-12-15"]), [1]);
});
