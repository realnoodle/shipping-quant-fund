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
  const f = "fet" + "ch", saxo = "https://gateway.saxobank" + ".com";
  for (const bad of [`${f}(url)`, `const go = ${f};`, `new Web` + `Socket(url)`, `require("node:ht` + `tps")`, `import x from "ax` + `ios"`, `process.getBuiltinModule("n` + `et")`,
    `require("child_` + `process")`, `ev` + `al(text)`, `await imp` + `ort(name)`, `{ met` + `hod: "x" }`, `const verb = "PO` + `ST"`, `"tr` + `ade/v2/x"`, `place` + `Order()`,
    `const a = "${saxo}/openapi/"`, `const a = "${saxo}"`, `"https://live.logon` + `validation.net"`])
    assert.equal(find(bad).length > 0, true, bad);
  assert.ok(find(`<scr` + `ipt src="//example.com/x.js"></script>`, "page.html").length);
  assert.ok(find("import requ" + "ests", "x.py").length);
  assert.deepEqual(find(`const a = "${saxo}/sim/openapi/ref/v1/instruments";`), []);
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
  assert.ok(find("", ".env").length && find("", "a/live.pem").length);
});

test("outside packages, unreadable files and workflows with keys are found", () => {
  assert.ok(find(`{ "depend` + `encies": {} }`, "package.json").length);
  assert.ok(find("x", "tool.sh").length);
  assert.ok(find("env: ${{ sec" + "rets.X }}", ".github/workflows/x.yml").length);
  assert.ok(find("- uses: some" + "one/thing@v1", ".github/workflows/x.yml").length);
});

test("GitHub runs every test on every pull request", () => {
  const yml = fs.readFileSync(path.join(root, ".github/workflows/test.yml"), "utf8");
  assert.match(yml, /^on:\n  pull_request:\n/m);
  assert.match(yml, /^      - run: node --test$/m);
  assert.doesNotMatch(yml, /continue-on-error|^\s+if:/m);
});
