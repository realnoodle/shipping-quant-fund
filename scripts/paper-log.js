// The only place a trade can go: a text file with one entry per line. Nothing here connects to a broker.
// Check a log:   node scripts/paper-log.js <log file>
// Add an entry:  node scripts/paper-log.js <log file> <entry.json>
const fs = require("node:fs");
const { newBook, applyEvent, ownerNotices } = require("../engine/guardrails.js");

// Applies every entry again from the start, so an entry edited into breaking a rule is found here.
function readBook(file) {
  const lines = fs.existsSync(file) ? fs.readFileSync(file, "utf8").split("\n").filter(Boolean) : [];
  return lines.reduce((book, line, i) => {
    try { return applyEvent(book, JSON.parse(line)); } catch (e) { throw new Error(`Line ${i + 1} of the log: ${e.message}`); }
  }, newBook());
}

function addEntry(file, entry, now = new Date()) {
  const book = applyEvent(readBook(file), entry);
  if (entry.date > now.toISOString().slice(0, 10)) throw new Error("Refused: the date is in the future");
  fs.appendFileSync(file, JSON.stringify({ ...entry, written: now.toISOString() }) + "\n");
  return book;
}

if (require.main === module) {
  const [file, entry] = process.argv.slice(2);
  try {
    if (!file || (!entry && !fs.existsSync(file))) throw new Error("Name an existing log file, or a log file and an entry to add.");
    const book = entry ? addEntry(file, JSON.parse(fs.readFileSync(entry, "utf8"))) : readBook(file);
    console.log(`Cash ${book.cash.toFixed(0)} NOK, ${book.holdings.length} holdings, last entry ${book.date || "none"}.`);
    ownerNotices(book).forEach(n => console.log(n));
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
module.exports = { readBook, addEntry };
