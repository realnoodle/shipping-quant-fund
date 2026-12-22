// The Python strategies and the macro board must follow the same companies.
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const { SEGMENTS } = require("../engine/universe.js");
const python = fs.readFileSync(path.join(__dirname, "../fund/universe.py"), "utf8");
const read = name => JSON.parse(python.match(new RegExp(`^${name} = (\\{[^}]*\\})`, "m"))[1].replace(/,\s*\}/, "}"));

test("fund/universe.py matches engine/universe.js", () => {
  for (const [name, members] of Object.entries(read("SEGMENTS"))) assert.deepEqual(members, SEGMENTS[name].members);
  for (const [name, members] of Object.entries(read("BASKET"))) for (const t of members) assert.ok(SEGMENTS[name].members.includes(t), t);
});
