const test = require("node:test"), assert = require("node:assert");
const { fridays, changes, average } = require("../scripts/findings.js");

test("weeks end on Friday, use the last price of the week and skip missing weeks", () => { // made-up numbers
  const f = fridays([["2024-01-04", 0, 10], ["2024-01-05", 0, 20], ["2024-01-08", 0, 1], ["2024-01-11", 0, 30], ["2024-01-22", 0, 40]]);
  assert.deepEqual([...f], [["2024-01-05", 20], ["2024-01-12", 30], ["2024-01-26", 40]]);
  assert.deepEqual([...changes(f)], [["2024-01-12", 0.5]]);
  assert.deepEqual([...changes(f, true)], [["2024-01-12", 10]]);
});

test("the segment average uses the members that have a week", () => { // made-up numbers
  assert.deepEqual([...average([new Map([["a", 1], ["b", 2]]), new Map([["b", 4]])])], [["a", 1], ["b", 3]]);
});
