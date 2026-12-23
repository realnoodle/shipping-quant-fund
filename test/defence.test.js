// A defence that skips the awkward parts should not pass unnoticed.
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const template = fs.readFileSync(path.join(root, "docs/defence-template.md"), "utf8").split("\n---\n")[1];

const headings = text => text.match(/^## .*$/gm) || [];
// The first cell of every row, by section: scenarios A to J, luck checks 1 to 12, the stages of a trade.
const rows = (text, heading) => {
  const section = text.split(/^(?=## )/m).find(s => s.startsWith(heading)) || "";
  return [...section.matchAll(/^\| *(?:\*\*)?([A-J]|\d+|[^|*{]+?)(?:\*\*)? *\|/gm)].map(m => m[1]);
};
const FIXED = ["## 3.", "## 4.", "## 5.", "## 6."];
const optional = ["Kind", "A gap that should close (statistical arbitrage)", "Trend", "Choosing between companies",
  "Event, such as a canal closing", "Options", "Hedge"]; // guidance in the template, not asked for in a defence

function problems(text) {
  const out = [];
  if (headings(text).join() !== headings(template).join()) out.push("headings");
  for (const h of FIXED) {
    const have = rows(text, h);
    for (const row of rows(template, h)) if (!optional.includes(row) && !have.includes(row)) out.push(`${h} ${row}`);
  }
  if (/\{[^}\n]+\}/.test(text)) out.push("empty field");
  const lines = text.split("\n"), divider = l => /^\|[-| ]+\|$/.test(l ?? "");
  lines.forEach((l, i) => { // the row above a divider holds the column names, and may be blank
    if (l.startsWith("|") && !divider(l) && !divider(lines[i + 1]) && l.split("|").slice(1, -1).some(c => !c.trim())) out.push("empty cell: " + l.split("|")[1].trim());
  });
  return out;
}

test("the template asks for ten scenarios, twelve luck checks and both ends of a trade", () => {
  assert.equal(rows(template, "## 5.").filter(r => /^[A-J]$/.test(r)).join(""), "ABCDEFGHIJ");
  assert.equal(rows(template, "## 3.").filter(r => /^\d+$/.test(r)).length, 12);
  for (const row of ["Starts when", "Longest length", "Ends at a loss"]) assert.ok(rows(template, "## 6.").includes(row), row);
});

test("every defence is complete", () => {
  const ideas = path.join(root, "ideas");
  const files = fs.readdirSync(ideas).map(d => path.join(ideas, d, "defence.md")).filter(f => fs.existsSync(f));
  assert.ok(files.length > 0);
  for (const f of files) assert.deepEqual(problems(fs.readFileSync(f, "utf8")), [], path.relative(root, f));
});

test("a skipped scenario, luck check, stage or field is found", () => {
  const filled = template.replace(/\{[^}\n]+\}/g, "filled in");
  assert.deepEqual(problems(filled), []);
  const without = start => filled.split("\n").filter(l => !l.startsWith(start)).join("\n");
  assert.deepEqual(problems(without("| F |")), ["## 5. F"]);
  assert.deepEqual(problems(without("| 5 |")), ["## 3. 5"]);
  assert.deepEqual(problems(without("| **Ends at a loss**")), ["## 6. Ends at a loss"]);
  assert.deepEqual(problems(without("## 4.")).includes("headings"), true);
  assert.deepEqual(problems(filled + "\n{number}"), ["empty field"]);
  // Only the fields filled in, and the kroner of one scenario left blank.
  assert.deepEqual(problems(filled.replace(/^(\| E \|[^|]*\|)[^|]*\|/m, "$1 |")), ["empty cell: E"]);
});
