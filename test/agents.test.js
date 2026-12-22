// The limits on the agents are only worth something if they cannot disappear unnoticed.
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "../.claude/agents");

const tools = {
  "shipping-researcher": "Read, Grep, Glob, WebSearch, WebFetch, Write",
  "options-quant": "Read, Grep, Glob, Write, Edit, Bash",
  "quant-developer": "Read, Grep, Glob, Write, Edit, Bash, WebSearch, WebFetch",
  "historian": "Read, Grep, Glob, Bash, WebSearch, WebFetch",
  "risk-officer": "Read, Grep, Glob",
  "investment-chief": "Read, Grep, Glob"
};

test("each agent has exactly the tools its role allows", () => {
  assert.deepEqual(fs.readdirSync(dir).sort(), Object.keys(tools).map(n => n + ".md").sort());
  for (const [name, expected] of Object.entries(tools)) {
    const head = fs.readFileSync(path.join(dir, name + ".md"), "utf8").split("---")[1];
    assert.equal(head.match(/^name: (.*)$/m)[1], name);
    assert.equal(head.match(/^tools: (.*)$/m)[1], expected, name);
    assert.doesNotMatch(head, /permissionMode|hooks/);
  }
});
