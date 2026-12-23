const test = require("node:test"), assert = require("node:assert");
const { checkSeries } = require("../engine/checks.js");
const { tidyYahoo, lateCloses, count } = require("../scripts/download.js");

test("a clean series has no problems, a bad one lists each", () => { // made-up numbers
  const today = "2024-01-09";
  assert.deepEqual(checkSeries([["2024-01-05", 1], ["2024-01-08", 2]], { today }), []);
  assert.deepEqual(checkSeries([], { today }), ["no data"]);
  assert.deepEqual(checkSeries([["2023-12-01", 1], ["2023-12-01", 1], ["2023-11-30", NaN], ["2023-12-20", 1]], { today }), [
    "duplicate day 2023-12-01", "no number on 2023-11-30", "out of order at 2023-11-30",
    "gap of 20 days before 2023-12-20", "stale: newest is 2023-12-20, 20 days old"]);
});

test("Yahoo rows: exchange-local dates, blanks dropped, the later of two rows for a day kept", () => { // made-up numbers
  const t = s => Date.parse(s) / 1000;
  const rows = tidyYahoo({
    meta: { exchangeTimezoneName: "America/New_York" },
    timestamp: [t("2024-01-02T14:30Z"), t("2024-01-03T14:30Z"), t("2024-01-04T14:30Z"), t("2024-01-05T02:00Z")],
    indicators: { quote: [{ close: [10, null, 11, 12] }], adjclose: [{ adjclose: [9, null, 10, 11] }] },
  });
  assert.deepEqual(rows, [["2024-01-02", 10, 9], ["2024-01-04", 12, 11]]);
});

test("a midnight stamp keeps its own day in summer and winter", () => { // made-up numbers
  const day = stamp => tidyYahoo({ meta: { exchangeTimezoneName: "America/New_York", gmtoffset: -18000 },
    timestamp: [Date.parse(stamp) / 1000], indicators: { quote: [{ close: [1] }] } })[0][0];
  assert.equal(day("2024-07-08T04:00Z"), "2024-07-08");
  assert.equal(day("2024-01-08T05:00Z"), "2024-01-08");
});

test("weekend rows, missing trading days and frozen prices are reported", () => { // made-up numbers
  const today = "2024-01-09", tradingDays = ["2024-01-04", "2024-01-05", "2024-01-08", "2024-01-09"];
  assert.deepEqual(checkSeries([["2024-01-04", 1], ["2024-01-07", 2], ["2024-01-08", 3]], { today, tradingDays }), ["weekend row 2024-01-07", "missing trading day 2024-01-05"]);
  assert.deepEqual(checkSeries([["2024-01-04", 1], ["2024-01-05", 1], ["2024-01-08", 1], ["2024-01-09", 1]], { today, tradingDays, maxSame: 2 }), ["unchanged for more than 2 days at 2024-01-08"]);
});

test("a blank ship count is missing, not zero", () => {
  assert.ok(Number.isNaN(count(""))); assert.equal(count("0"), 0);
});

test("a finished day without a close is reported, today and older gaps are not", () => {
  const at = day => Date.parse(`${day}T14:30:00Z`) / 1000, days = ["2026-12-18", "2026-12-21", "2026-12-22", "2026-12-23"];
  const result = close => ({ meta: { exchangeTimezoneName: "America/New_York" }, timestamp: days.map(at), indicators: { quote: [{ close }] } });
  assert.deepEqual(lateCloses(result([null, 1, null, null]), "2026-12-23"), ["no close yet for 2026-12-22, download again later"]);
  assert.deepEqual(lateCloses(result([null, 1, 1, null]), "2026-12-23"), []);
});
