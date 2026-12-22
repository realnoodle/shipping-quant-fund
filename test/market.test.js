const test = require("node:test"), assert = require("node:assert");
const { parseMarket } = require("../engine/market.js");

test("reads a price table and marks blanks as missing", () => { // made-up numbers
  const { dates, cols } = parseMarket("Date,AAA,BBB\n2024-01-02,10.5,\r\n2024-01-03,11,20\n");
  assert.deepEqual(dates, ["2024-01-02", "2024-01-03"]);
  assert.deepEqual([...cols.AAA], [10.5, 11]);
  assert.deepEqual([...cols.BBB], [NaN, 20]);
});
