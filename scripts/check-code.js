// Fails when a file could reach a broker, send anything over the internet, or holds a key. Run: node scripts/check-code.js
// It also runs as a test, so on every pull request. It reads text: it catches accidents and plain attempts, not disguised code.
// Changing a list below to connect to a broker or to send data is the owner's decision.
const fs = require("node:fs"), path = require("node:path");

// The only files that may use the internet, and the addresses each may name.
const MAY_DOWNLOAD = { "scripts/download.js": ["query1.finance.yahoo.com", "raw.githubusercontent.com", "ssr.finanstilsynet.no"] };
// Tests that start another program, always one of our own scripts.
const MAY_START_PROGRAMS = ["test/agents.test.js"];

// Some patterns write a letter as [X], so that this file does not match itself.
const CODE = /\.(js|html|py|json|ya?ml|svg)$/, KNOWN = /(\.(js|html|py|json|ya?ml|svg|css|md|txt|csv|jsonl|png|jpg)|(^|\/)(LICENSE|\.gitignore))$/;
const MODULE = names => new RegExp(`(require\\s*\\(\\s*|from\\s+|import\\s+|getBuiltinModule\\s*\\(\\s*)["'\`](node:)?(${names})(/[^"'\`]*)?["'\`]`);
const NETWORK = [/\bfetch\b/, /\b([X]MLHttpRequest|[W]ebSocket|[E]ventSource|[W]ebTransport|[R]TCPeerConnection|[s]endBeacon)\b/, MODULE("https?|http2|net|tls|dgram|undici|axios|ws"),
  /<script[^>]*\bsrc\s*=\s*["']?\s*(https?:)?\/\//i, /\bfrom\s+["']https?:/, /<(form|iframe|object|embed)\b/i,
  /^\s*(import|from)\s+(requests|urllib|http|aiohttp|httpx|socket|websockets?)\b/, /\b(curl|wget)\s/];
const PROGRAMS = [MODULE("child_process|worker_threads|vm"), /^\s*(import|from)\s+subprocess\b/, /\bos\.(system|popen)\b/];
const HIDDEN = [/\beval\s*\(/, /\bnew\s+Function\b/, /\bimport\s*\(/, /\b__import__\b/];
const SENDING = [/\bmethod["']?\s*[:=,}]/, /["'`](POST|PUT|PATCH|DELETE)["'`]/];
const ORDERS = [/\btrade\/v\d/i, /[/]orders\b/i, /place_?(multileg_?)?order/i, /set_?brokerage_?model/i, /\blean\s+(live|cloud\s+live)\b/i, /\blive\/create\b/i];
const SAXO = /(saxobank\.com(?!\/sim\/openapi\/)|\blogonvalidation\.net)/i;
const KEYS = [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\beyJ[\w-]{10,}\.[\w-]{10,}/, /\b(gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|sk-[\w-]{20,}|xox[abprs]-[\w-]{10,})/,
  /\bBearer\s+[\w.~+/-]{16,}/, /(password|passwd|secret|token|api_?key|app_?key|access_?key)["']?\s*[:=]\s*["'`][^"'`\s$]{8,}["'`]/i];

// files: [{ path, text }]. Returns "path:line: problem" for each find. It never repeats the text it found, because that could be a key.
function checkFiles(files) {
  const out = [];
  for (const { path: file, text } of files) {
    if (/(^|\/)\.env|\.(pem|key|p12|pfx)$/i.test(file)) { out.push(`${file}: a file type that holds keys`); continue; }
    if (!KNOWN.test(file)) { out.push(`${file}: a file type this check cannot read`); continue; }
    const code = CODE.test(file), hosts = MAY_DOWNLOAD[file];
    text.split("\n").forEach((line, i) => {
      const hit = rules => rules.some(r => r.test(line)), say = what => out.push(`${file}:${i + 1}: ${what}`);
      if (hit(KEYS)) say("looks like a key, password or token");
      if (!code) return;
      if (!hosts && hit(NETWORK)) say("uses the internet, and this file may not");
      if (hosts) for (const m of line.matchAll(/https?:\/\/([^/"'`\s?#]*)/g)) if (!hosts.includes(m[1])) say("an address that is not on this file's list");
      if (!MAY_START_PROGRAMS.includes(file) && hit(PROGRAMS)) say("starts another program");
      if (hit(HIDDEN)) say("runs code that this check cannot read");
      if (hit(SENDING)) say("could send data, and downloads only read");
      if (hit(ORDERS)) say("looks like a broker order");
      if (SAXO.test(line)) say("a Saxo address outside the simulation");
      if (/^\.github\//.test(file) && /\bsecrets\b|pull_request_target|uses:(?!\s*actions\/)/.test(line)) say("a workflow with access to keys or with outside code");
    });
    if (/(^|\/)package\.json$/.test(file) && /"(\w*[dD]ependencies|(pre|post)?install|prepare)"\s*:/.test(text)) out.push(`${file}: adds outside code`);
  }
  return out;
}

const SKIP = [".git", "node_modules", "data/raw", ".claude/worktrees", ".claude/settings.local.json"];
function repositoryFiles(root, dir = "") {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(d => {
    const file = path.posix.join(dir, d.name);
    if (SKIP.includes(file) || d.name === ".DS_Store") return [];
    return d.isDirectory() ? repositoryFiles(root, file) : [{ path: file, text: d.isFile() ? fs.readFileSync(path.join(root, file), "utf8") : "" }];
  });
}

if (require.main === module) {
  const files = repositoryFiles(path.join(__dirname, "..")), found = checkFiles(files);
  console.log(found.length ? found.join("\n") : `${files.length} files checked, nothing found.`);
  if (found.length) process.exitCode = 1;
}
module.exports = { checkFiles, repositoryFiles };
