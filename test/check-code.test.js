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
  for (const bad of [`<scr` + `ipt src="//example.com/x.js"></script>`, `<im` + `g src="https://example.com/x.png">`, `a { background: ur` + `l(https://example.com/x.png) }`]) assert.ok(find(bad, "page.html").length, bad);
  assert.ok(find(`${req}("../node_` + `modules/x")`).length);
  for (const bad of ["MetaTrader5", "saxo_openapi", "os, requests", "math, urllib3 as u", "requests"]) assert.ok(find(`${imp} ${bad}`, "x.py").length, bad);
  assert.ok(find(`from ib_insync ${imp} IB`, "x.py").length);
  assert.ok(find(`x = 1; ${imp} requests`, "x.py").length);
});

test("ordinary code passes", () => {
  const imp = "imp" + "ort";
  assert.deepEqual(find(`const a = "https://gateway.saxobank.com/sim/openapi/ref/v1/instruments";`), []);
  assert.deepEqual(find(`const fs = require("node:fs"), m = require("../engine/market.js");\nif (require.main === module) run();`), []);
  assert.deepEqual(find(`from datetime ${imp} datetime, timedelta\nfrom fund.signals ${imp} trend\n${imp} json`, "scripts/x.py"), []);
  assert.deepEqual(find("The password: only the owner types it. No key or token is stored.", "docs/x.md"), []);
});

test("the download script may read its own sources and nothing else", () => {
  const f = "fet" + "ch", file = "scripts/download.js";
  assert.deepEqual(find(`${f}("https://query1.finance.yahoo.com/v8/x")`, file), []);
  assert.equal(find(`${f}("https://example.com/x")`, file).length, 1);
  assert.equal(find(`${f}("https://query1.finance.yahoo.com.example.com/x")`, file).length, 1);
  assert.equal(find(`${f}("https://query1.finance.yahoo.com/x", { met` + `hod: verb })`, file).length, 1);
});

test("Python code cannot reach a broker or the internet, hide code or hold a key", () => {
  const imp = "imp" + "ort", ok = `from AlgorithmImports ${imp} *\nclass A(QCAlgorithm):\n    def initialize(self):\n        if self.live_mode:\n            raise Exception("x")\n`;
  for (const folder of ["fund", "scripts", "test", "quantconnect"]) for (const bad of [`${imp} requests`, `${imp} socket`, `${imp} subprocess`, `${imp} os`, `${imp} importlib`, `if x: ${imp} ib_insync`, `from urllib.request ${imp} urlopen`,
    "self.down" + "load(x)", "self.not" + "ify.web(x, y)", "Remote" + "File", "pd.read_" + "csv(x)", `a = "https:` + `//example.com"`, "ex" + "ec(text)", "x = comp" + "ile(text, a, b)", "__buil" + "tins__",
    `a = "https://gateway.saxobank` + `.com/openapi/"`, "place_" + "order(x)", "self.set_brokerage" + "_model(x)", `api_k` + `ey = "abcd1234efgh"`, "SAXO_TOK" + "EN = 'abcdefghij'"])
    assert.ok(checkFiles([{ path: `${folder}/x.py`, text: folder === "quantconnect" ? ok + bad : bad }]).length, `${folder}: ${bad}`);
  // Simulated orders pass in quantconnect/ only, and only when the file refuses to run live.
  for (const order of ["market_on_close_order", "set_holdings", "liquidate", "limit_order", "MarketOrder", "buy"]) {
    const call = `        self.${order}(a, 1)`;
    assert.deepEqual(find(ok + call, "quantconnect/x.py"), []);
    assert.ok(find(ok.replace("raise", "pass #") + call, "quantconnect/x.py").length, order);
    for (const file of ["fund/x.py", "scripts/x.py", "test/x.py"]) assert.ok(find(call, file).length, `${file}: ${order}`);
  }
  for (const file of ["fund/x.py", "scripts/x.py", "x.py"]) assert.ok(find(ok, file).length, file);
  for (const bad of [`${imp} json`, `from pathlib ${imp} Path`, `x = open("a")`]) assert.ok(find(bad, "fund/x.py").length, bad);
});

test("a QuantConnect file must refuse live mode at the start of every class", () => {
  const imp = "imp" + "ort", load = `from AlgorithmImports ${imp} *\n`, order = "        self.market_order(a, 1)\n", refuse = `        if self.live_mode:\n            raise RuntimeError("x")\n`;
  const algorithm = (name, body, doc = "") => `class ${name}(QCAlgorithm):\n${doc}    def initialize(self):\n${body}`, good = algorithm("A", refuse + order), file = "quantconnect/x.py";
  assert.deepEqual(find(load + good, file), []);
  assert.deepEqual(find(load + algorithm("A", refuse + order, `    """Text."""\n    x = 1\n\n`) + "\n\n" + good.replace("A(", "B("), file), []);
  for (const [why, bad] of Object.entries({
    "orders without a class": "def go(a):\n    a.market_order(b, 1)\n",
    "QuantConnect without a class": load,
    "only the first class refuses": load + good + algorithm("B", order),
    "only the last class refuses": load + algorithm("B", order) + good,
    "a class built on the first one": load + good + `class B(A):\n    def initialize(self):\n${order}`,
    "refusal in another function": load + algorithm("A", order) + "    def other(self):\n" + refuse,
    "refusal in the class description": load + algorithm("A", order, `    """\n    def initialize(self):\n${refuse}    """\n`),
    "refusal in the method description": load + algorithm("A", `        """\n${refuse}        """\n${order}`),
    "refusal after an order": load + algorithm("A", order + refuse),
    "refusal in a comment": load + algorithm("A", refuse.replace(/^/gm, "#") + "\n" + order),
    "refusal that only sometimes applies": load + algorithm("A", refuse.replace("live_mode:", "live_mode and x:") + order),
    "a second initialize": load + good + `    def initialize(self):\n${order}`,
    "no initialize": load + "class A(QCAlgorithm):\n    def on_data(self, data):\n" + order,
  })) assert.ok(find(bad, file).length, why);
});

test("Python cannot take the operating system out of an allowed module", () => {
  const imp = "imp" + "ort";
  for (const file of ["fund/x.py", "scripts/x.py", "test/x.py", "quantconnect/x.py"])
    for (const bad of [`from random ${imp} _os`, `from random ${imp} (Random,\n  _os as x)`, `from random ${imp} \\\n  _os`, `from statistics ${imp} mean, sys`, `random._o` + "s.remove(x)", "statistics.sy" + "s.modules"])
      assert.ok(find(bad, file).some(p => /takes a system|cannot read/.test(p)), `${file}: ${bad}`);
  assert.ok(find(`from pathlib ${imp} os`, "scripts/x.py").length);
  assert.deepEqual(find(`from pathlib ${imp} Path\nfrom fund.signals ${imp} SIGNALS, basket  # os\nfrom unittest ${imp} mock`, "test/x.py"), []);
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
  assert.ok(find(`{ "hoo` + `ks": {} }`, ".claude/settings.json").length);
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
  assert.match(yml, /^      - run: python3 -m unittest discover test$/m);
  assert.doesNotMatch(yml, /continue-on-error|^\s+if:/m);
});
