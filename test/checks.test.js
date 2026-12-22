const test = require("node:test"), assert = require("node:assert");
const { checkSeries } = require("../engine/checks.js");
const { tidyYahoo } = require("../scripts/download.js");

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
    meta: { gmtoffset: -18000 },
    timestamp: [t("2024-01-02T14:30Z"), t("2024-01-03T14:30Z"), t("2024-01-04T14:30Z"), t("2024-01-05T02:00Z")],
    indicators: { quote: [{ close: [10, null, 11, 12] }], adjclose: [{ adjclose: [9, null, 10, 11] }] },
  });
  assert.deepEqual(rows, [["2024-01-02", 10, 9], ["2024-01-04", 12, 11]]);
});
