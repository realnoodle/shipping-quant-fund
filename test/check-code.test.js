// Fails when the repository gains a way to place an order, or a key. The bad lines below are split so that this file passes its own check.
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const { checkFiles, repositoryFiles } = require("../scripts/check-code.js");
const root = path.join(__dirname, "..");
const find = (text, file = "engine/x.js") => checkFiles([{ path: file, text }]);

test("the repository has no order code, no unexpected internet use and no keys", () => {
  const files = repositoryFiles(root);
  assert.ok(files.some(f => f.path === "scripts/download.js"));
  assert.deepEqual(checkFiles(files), []);
});

test("code that could reach a broker is found", () => {
  const f = "fet" + "ch", saxo = "https://gateway.saxobank" + ".com", req = "requ" + "ire", imp = "imp" + "ort";
  for (const bad of [`${f}(url)`, `const go = ${f};`, `new Web` + `Socket(url)`, `ev` + `al(text)`, `{ met` + `hod: "x" }`, `const verb = "PO` + `ST"`, `"tr` + `ade/v2/x"`,
    `place` + `Order()`, `submit_` + `order()`, `order_` + `send()`, `"np` + `x some-client"`, `const a = "${saxo}/openapi/"`, `const a = "${saxo}"`, `"https://live.logon` + `validation.net"`,
    `${req}("node:https")`, `${req}("child_process")`, `${req}("some-broker-client")`, `${req}(name)`, `const r = ${req};`, `${req}(\`node:\${x}\`)`, `process.get` + `BuiltinModule("net")`,
    `${imp} b from "saxo-client"`, `${imp} {\n  a\n}\nfrom "saxo-client"`, `${imp} "saxo-client"`, `await ${imp}("x")`, `exp` + `ort * from "saxo-client"`])
    assert.ok(find(bad).length, bad);
  assert.ok(find(`<scr` + `ipt src="//example.com/x.js"></script>`, "page.html").length);
  for (const bad of ["MetaTrader5", "saxo_openapi", "os, requests", "math, urllib3 as u", "requests"]) assert.ok(find(`${imp} ${bad}`, "x.py").length, bad);
  assert.ok(find(`from ib_insync ${imp} IB`, "x.py").length);
  assert.ok(find(`x = 1; ${imp} requests`, "x.py").length);
});

test("ordinary code passes", () => {
  const imp = "imp" + "ort";
  assert.deepEqual(find(`const a = "https://gateway.saxobank.com/sim/openapi/ref/v1/instruments";`), []);
  assert.deepEqual(find(`const fs = require("node:fs"), m = require("../engine/market.js");\nif (require.main === module) run();`), []);
  assert.deepEqual(find(`from AlgorithmImports ${imp} *\nfrom datetime ${imp} datetime, timedelta\n${imp} numpy as np`, "x.py"), []);
  assert.deepEqual(find("The password: only the owner types it. No key or token is stored.", "docs/x.md"), []);
});

test("the download script may read its own sources and nothing else", () => {
  const f = "fet" + "ch", file = "scripts/download.js";
  assert.deepEqual(find(`${f}("https://query1.finance.yahoo.com/v8/x")`, file), []);
  assert.equal(find(`${f}("https://example.com/x")`, file).length, 1);
  assert.equal(find(`${f}("https://query1.finance.yahoo.com.example.com/x")`, file).length, 1);
  assert.equal(find(`${f}("https://query1.finance.yahoo.com/x", { met` + `hod: verb })`, file).length, 1);
});

test("keys are found in any file, and the report does not repeat them", () => {
  const fake = "abcd1234" + "efgh5678ijkl";
  for (const bad of [`pass` + `word = "${fake}"`, `"client_sec` + `ret": "${fake}"`, `Bea` + `rer ${fake}`, "ey" + `J${fake}.${fake}`, `gh` + `p_${fake}`, "-----BEGIN PRIV" + "ATE KEY-----"]) {
    const found = find(bad, "docs/x.md");
    assert.equal(found.length, 1, bad);
    assert.ok(!found[0].includes(fake));
  }
  for (const bad of ["SAXO_TOK" + "EN=abcdefghij", "pass" + "word: correcthorse", "  api_k" + "ey: 12345678 # mine"]) for (const file of ["notes.txt", "x.yml", "docs/x.md"]) assert.ok(find(bad, file).length, bad);
  assert.ok(find("", ".env").length && find("", "a/live.pem").length);
});

test("agents get no outside tools", () => {
  const agent = tools => `---\nname: x\n${tools}\n---\nText`, file = ".claude/agents/x.md";
  assert.deepEqual(find(agent("tools: Read, Bash"), file), []);
  for (const bad of ["tools: Read, mcp_" + "_broker__buy", "tools: *", "model: inherit"]) assert.ok(find(agent(bad), file).length, bad);
  assert.ok(find("{}", ".mcp.json").length && find("{}", ".vscode/mcp.json").length);
  assert.ok(find(`{ "mcpSer` + `vers": {} }`, ".claude/settings.json").length);
});

test("outside packages, unreadable files and workflow steps that are not on the list are found", () => {
  assert.ok(find(`{ "depend` + `encies": {} }`, "package.json").length);
  assert.ok(find("x", "tool.sh").length);
  for (const bad of ["env: ${{ sec" + "rets.X }}", "- uses: someone/thing@v1", "- uses: actions/github-script@v7", "- run: npm inst" + "all x", "- run: node other.js", "- run: |", "on: pull_request" + "_target"])
    assert.ok(find(bad, ".github/workflows/x.yml").length, bad);
});

test("GitHub runs every test on every pull request", () => {
  const yml = fs.readFileSync(path.join(root, ".github/workflows/test.yml"), "utf8");
  assert.match(yml, /^on:\n  pull_request:\n/m);
  assert.match(yml, /^      - run: node --test$/m);
  assert.doesNotMatch(yml, /continue-on-error|^\s+if:/m);
});
