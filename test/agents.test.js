// The limits on the agents are only worth something if they cannot disappear unnoticed.
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process");
const root = path.join(__dirname, ".."), dir = path.join(root, ".claude/agents");
const hook = path.join(root, ".claude/hooks/risk-officer-commands.js");
const { allowed } = require(hook);

const tools = {
  "shipping-researcher": "Read, Grep, Glob, WebSearch, WebFetch, Write",
  "options-quant": "Read, Grep, Glob, Write, Edit, Bash",
  "historian": "Read, Grep, Glob, Bash, WebSearch, WebFetch",
  "risk-officer": "Read, Grep, Glob, Bash",
  "investment-chief": "Read, Grep, Glob"
};

test("each agent has exactly the tools its role allows", () => {
  assert.deepEqual(fs.readdirSync(dir).sort(), Object.keys(tools).map(n => n + ".md").sort());
  for (const [name, expected] of Object.entries(tools)) {
    const head = fs.readFileSync(path.join(dir, name + ".md"), "utf8").split("---")[1];
    assert.equal(head.match(/^name: (.*)$/m)[1], name);
    assert.equal(head.match(/^tools: (.*)$/m)[1], expected, name);
    assert.doesNotMatch(head, /permissionMode/);
  }
});

test("the risk officer's shell is limited to the limit check and the tests", () => {
  const head = fs.readFileSync(path.join(dir, "risk-officer.md"), "utf8").split("---")[1];
  assert.match(head, /PreToolUse:\s+- matcher: "Bash"[\s\S]*risk-officer-commands\.js/);
  for (const c of ["node --test", "node --test test/market.test.js", "node scripts/check-limits.js ideas/001-x/position.json"])
    assert.ok(allowed(c), c);
  for (const c of ["echo 1 > engine/limits.js", "node --test; rm README.md", "node --test && ls", "node --test > a", "node --test $(ls)",
    "node -e 1", "node --test --import=x", "node --test ../x.js", "node --test /tmp/x.js", "sed -i s/3/9/ README.md", "node --test\nls", ""])
    assert.ok(!allowed(c), c);
});

test("the hook refuses with exit code 2, also when its input is unreadable", () => {
  const run = input => spawnSync(process.execPath, [hook], { input }).status;
  assert.equal(run(JSON.stringify({ tool_input: { command: "node --test" } })), 0);
  assert.equal(run(JSON.stringify({ tool_input: { command: "touch x" } })), 2);
  assert.equal(run("not json"), 2);
});
