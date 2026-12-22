// Fails when a file could reach a broker, send anything over the internet, or holds a key. Run: node scripts/check-code.js
// It also runs as a test, so on every pull request. It reads text: it catches accidents and plain attempts, not disguised code.
// Changing a list below to connect to a broker or to send data is the owner's decision.
const fs = require("node:fs"), path = require("node:path");

// The only files that may use the internet, and the addresses each may name.
const MAY_DOWNLOAD = { "scripts/download.js": ["query1.finance.yahoo.com", "raw.githubusercontent.com", "ssr.finanstilsynet.no"] };
// Tests that start another program, always one of our own scripts.
const MAY_START_PROGRAMS = [];

// Some patterns write a letter as [X], so that this file does not match itself.
const CODE = /(\.(js|html|py|json|ya?ml|svg)$|^\.claude\/)/, KNOWN = /(\.(js|html|py|json|ya?ml|svg|css|md|txt|csv|jsonl|png|jpg)|(^|\/)(LICENSE|\.gitignore))$/;
// Everything a file may load. Files in this repository are always allowed, anything else is refused.
const NODE_MODULES = ["fs", "path", "os", "url", "util", "test", "assert", "assert/strict"];
// Python may load less the closer it is to a decision: fund/ only calculates, and only quantconnect/ may load QuantConnect.
const CALCULATION = ["datetime", "math", "statistics", "random", "collections", "itertools", "fund"];
const pythonModules = file => file.startsWith("fund/") ? CALCULATION : file.startsWith("quantconnect/") ? [...CALCULATION, "AlgorithmImports", "numpy", "pandas"]
  : [...CALCULATION, "json", "csv", "re", "pathlib", "unittest", "scripts", "quantconnect"];
// Everything a GitHub workflow may run.
const WORKFLOW_RUNS = ["node --test", "node scripts/check-code.js", "python3 -m unittest discover test"], WORKFLOW_USES = /^actions\/(checkout|setup-node|setup-python)@v\d+$/;

// The pages may load their fonts from Google, and nothing else.
const NETWORK = [/\bfetch\b/, /\b([X]MLHttpRequest|[W]ebSocket|[E]ventSource|[W]ebTransport|[R]TCPeerConnection|[s]endBeacon)\b/,
  /<(script|img|source|video|audio|link)\b[^>]*\b(src|srcset|href)\s*=\s*["']?\s*(https?:)?\/\/(?!fonts\.googleapis\.com\/)/i, /\burl\(\s*["']?\s*(https?:)?\/\//i, /<(form|iframe|object|embed)\b/i, /\b(curl|wget)\s/];
const PROGRAMS = [/\bos\.(system|popen)\b/, /\b(npx|bunx|uvx|pnpm|yarn)\s/, /\b(npm|pip3?)\s+(i|ci|install|exec)\b/];
const HIDDEN = [/\beval\s*\(/, /\bexec\s*\(\s*["'`]/, /\bnew\s+Function\b/, /\bimport\s*\(/, /\b__import__\b/, /\b([g]etBuiltinModule|[c]reateRequire|[_]linkedBinding)\b/, /\bprocess\.binding\b/];
// Python only. No Python file needs a web address. QuantConnect can download, send messages and read remote files.
const PYTHON_NETWORK = [/https?:\/\//i, /\.(download|notify)\b/i, /\bremote_?file\b/i, /\bread_(csv|json|html|xml|table|excel|parquet|feather|pickle)\b/];
// Listed modules load some of these themselves, so "from pathlib import os" would hand them on.
const SYSTEM = "_*(os|sys|io|subprocess|socket|shutil|importlib|builtins|asyncio|pkgutil|inspect|codecs)";
const PYTHON_HIDDEN = [/(?<![.\w])(exec|compile|globals|vars)\s*\(/, /__builtins__/, new RegExp(`\\.${SYSTEM}\\b`)];
// QuantConnect's order calls. They are simulated in a backtest, so quantconnect/ may use them, but only where refusesLive() holds.
const PYTHON_ORDERS = /\.(\w*order|set_?holdings|liquidate|exercise_?option|buy|sell)\s*\(/i;
const SENDING = [/\bmethod["']?\s*[:=,}]/, /["'`](POST|PUT|PATCH|DELETE)["'`]/];
const ORDERS = [/\btrade\/v\d/i, /[/]orders\b/i, /(place|submit|send|create)_?(multileg_?)?order/i, /\border_?send\b/i, /set_?brokerage_?model/i, /\blean\s+(live|cloud\s+live)\b/i, /\blive\/create\b/i];
const SAXO = /(saxobank\.com(?!\/sim\/openapi\/)|\blogonvalidation\.net)/i;
// Connections that give an agent new tools, such as a broker's.
const TOOLS = /\bmcp__|mcp_?servers|mcpjson|\benabledPlugins\b|\bextraKnownMarketplaces\b/i;
const NAME = "(password|passwd|secret|token|api_?key|app_?key|access_?key)";
const KEYS = [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\beyJ[\w-]{10,}\.[\w-]{10,}/, /\b(gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|sk-[\w-]{20,}|xox[abprs]-[\w-]{10,})/,
  /\bBearer\s+[\w.~+/-]{16,}/, new RegExp(`${NAME}\\w*["']?\\s*[:=]\\s*["'\`][^"'\`\\s$]{8,}["'\`]`, "i"), new RegExp(`${NAME}\\w*\\s*[:=]\\s*(?=\\S*\\d)[\\w.~+/-]{16,}`, "i")];
// Without quotation marks, in files that are not program code: one word of eight characters or more, to the end of the line.
const BARE_KEY = new RegExp(`${NAME}\\w*["']?\\s*[:=]\\s*[^\\s"'\`<$][^\\s"'\`]{7,}\\s*(#.*|[|,;\`].*)?$`, "i");

// Returns [position, name] for each thing a JavaScript file or page loads. A name that is worked out while running comes back as null.
function loadedByScript(text) {
  const named = /\brequire\s*\(\s*(["'`])(.*?)\1\s*\)|\b(?:import|export)\b[^;"'`()]*?\bfrom\s*(["'`])(.*?)\3|\bimport\s*(["'`])(.*?)\5/g;
  return [...[...text.matchAll(named)].map(m => [m.index, m[2] ?? m[4] ?? m[6]]),
    ...[...text.matchAll(/\brequire\b(?!\.main\b)(?!\s*\(\s*(["'`]).*?\1\s*\))/g)].map(m => [m.index, null])];
}
function loadedByPython(text) {
  return [...text.matchAll(/(?:^|[;:])[ \t]*(?:from[ \t]+(\S+)[ \t]+import\b|import[ \t]+([^\n;#]+))/gm)]
    .flatMap(m => (m[1] ? [m[1]] : m[2].split(",").map(x => x.trim().split(/\s/)[0])).map(name => [m.index + m[0].search(/\S/), name]));
}

// Names taken out of a module, as [position, name].
function namesFromPython(text) {
  return [...text.matchAll(/\bfrom[ \t]+\S+[ \t]+import\b((?:[ \t]|\\\r?\n)*\([^)]*\)|(?:\\\r?\n|[^\n;])*)/g)]
    .flatMap(m => m[1].replace(/#.*/g, "").split(/[(),]/).map(x => [m.index, x.replace(/\\/g, " ").trim().split(/\s/)[0]]));
}
// True when the file has a class, and every class starts its only initialize by refusing live mode. Text in quotes does not count.
function refusesLive(text) {
  const lines = text.replace(/("""|''')[\s\S]*?\1/g, "").split("\n").filter(l => l.trim() && !/^\s*#/.test(l)), indent = l => l.search(/\S/);
  const starts = lines.flatMap((l, i) => (/^\s*class\b/.test(l) ? [i] : []));
  return starts.length > 0 && starts.every(at => {
    const after = lines.slice(at + 1), end = after.findIndex(l => indent(l) <= indent(lines[at])), body = end < 0 ? after : after.slice(0, end);
    const own = body.length ? indent(body[0]) : 0, first = body.findIndex(l => indent(l) === own && /^\s*def initialize\(self\):\s*$/.test(l));
    return first >= 0 && body.filter(l => /\binitialize\b\s*(\(self\)|=)/i.test(l)).length === 1
      && /^\s*if self\.live_mode:\s*$/.test(body[first + 1] ?? "") && /^\s*raise\b/.test(body[first + 2] ?? "") && indent(body[first + 2]) > indent(body[first + 1]);
  });
}

// files: [{ path, text }]. Returns "path:line: problem" for each find. It never repeats the text it found, because that could be a key.
function checkFiles(files) {
  const out = [];
  for (const { path: file, text } of files) {
    if (/(^|\/)\.env|\.(pem|key|p12|pfx)$/i.test(file)) { out.push(`${file}: a file type that holds keys`); continue; }
    if (/(^|\/)\.?mcp\.json$/i.test(file)) { out.push(`${file}: connects agents to outside tools`); continue; }
    if (!KNOWN.test(file)) { out.push(`${file}: a file type this check cannot read`); continue; }
    const code = CODE.test(file), program = /\.(js|html|py|svg)$/.test(file), hosts = MAY_DOWNLOAD[file], starts = MAY_START_PROGRAMS.includes(file), workflow = /^\.github\/.*\.ya?ml$/.test(file);
    const python = /\.py$/.test(file), quantconnect = python && file.startsWith("quantconnect/");
    const say = (line, what) => out.push(`${file}:${line}: ${what}`), lineAt = i => text.slice(0, i).split("\n").length;
    text.split("\n").forEach((line, i) => {
      const hit = rules => rules.some(r => r.test(line)), n = i + 1;
      if (hit(KEYS) || (!program && BARE_KEY.test(line))) say(n, "looks like a key, password or token");
      if (!code) return;
      if (!hosts && hit(NETWORK)) say(n, "uses the internet, and this file may not");
      if (hosts) for (const m of line.matchAll(/https?:\/\/([^/"'`\s?#]*)/g)) if (!hosts.includes(m[1])) say(n, "an address that is not on this file's list");
      if (!starts && hit(PROGRAMS)) say(n, "starts another program");
      if (hit(HIDDEN)) say(n, "runs code that this check cannot read");
      if (hit(SENDING)) say(n, "could send data, and downloads only read");
      if (hit(ORDERS)) say(n, "looks like a broker order");
      if (SAXO.test(line)) say(n, "a Saxo address outside the simulation");
      if (/(\.json$|^\.claude\/)/.test(file) && TOOLS.test(line)) say(n, "connects agents to outside tools");
      if (/^\.claude\/.*\.json$/.test(file) && /"(hooks|command)"\s*:/.test(line)) say(n, "a command that Claude Code would run by itself");
      if (python) {
        if (hit(PYTHON_NETWORK)) say(n, "uses the internet, and Python files may not");
        if (hit(PYTHON_HIDDEN)) say(n, "runs code that this check cannot read");
        if (!quantconnect && PYTHON_ORDERS.test(line)) say(n, "a QuantConnect order outside quantconnect/");
        if (file.startsWith("fund/") && /(?<![.\w])open\s*\(/.test(line)) say(n, "opens a file, and fund/ only calculates");
      }
      if (!workflow) return;
      if (/\bsecrets\b|pull_request_target/.test(line)) say(n, "a workflow with access to keys");
      const runs = line.match(/\brun["']?\s*:\s*(.*?)\s*$/), uses = line.match(/\buses["']?\s*:\s*(.*?)\s*$/);
      if ((runs && !WORKFLOW_RUNS.includes(runs[1])) || (uses && !WORKFLOW_USES.test(uses[1]))) say(n, "a workflow step that is not on the list");
    });
    if (/\.(js|html|svg)$/.test(file)) for (const [at, name] of loadedByScript(text)) {
      const plain = name?.replace(/^node:/, "");
      if ((!/^\.\.?\//.test(name ?? "") || /node_modules/.test(name)) && !NODE_MODULES.includes(plain) && !(starts && (name === null || plain === "child_process"))) say(lineAt(at), "loads something that is not on the list");
    }
    if (python) for (const [at, name] of loadedByPython(text)) if (!name.startsWith(".") && !pythonModules(file).includes(name.split(".")[0])) say(lineAt(at), "loads something that is not on the list");
    if (python) for (const [at, name] of namesFromPython(text)) if (new RegExp(`^(${SYSTEM}|_.*)$`).test(name)) say(lineAt(at), "takes a system module out of another module");
    if (quantconnect && (PYTHON_ORDERS.test(text) || loadedByPython(text).some(([, name]) => name.startsWith("AlgorithmImports"))) && !refusesLive(text))
      out.push(`${file}: every class in a QuantConnect file must start initialize by refusing live mode, and orders need such a class`);
    if (/^\.claude\/agents\//.test(file) && !/^tools:[ \t]*[A-Z][^*\n]*$/m.test(text.split(/^---$/m)[1] ?? "")) out.push(`${file}: an agent without a list of tools gets all of them`);
    if (/(^|\/)package\.json$/.test(file) && /"(\w*[dD]ependencies|(pre|post)?install|prepare)"\s*:/.test(text)) out.push(`${file}: adds outside code`);
  }
  return out;
}

const SKIP = [".git", "node_modules", "data/raw", ".claude/worktrees", ".claude/settings.local.json"];
function repositoryFiles(root, dir = "") {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(d => {
    const file = path.posix.join(dir, d.name);
    if (SKIP.includes(file) || d.name === ".DS_Store" || (d.name === "__pycache__" && !process.env.CI)) return []; // on GitHub, a committed one is a problem
    return d.isDirectory() ? repositoryFiles(root, file) : [{ path: file, text: d.isFile() ? fs.readFileSync(path.join(root, file), "utf8") : "" }];
  });
}

if (require.main === module) {
  const files = repositoryFiles(path.join(__dirname, "..")), found = checkFiles(files);
  console.log(found.length ? found.join("\n") : `${files.length} files checked, nothing found.`);
  if (found.length) process.exitCode = 1;
}
module.exports = { checkFiles, repositoryFiles };
