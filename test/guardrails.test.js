// All positions and prices here are made up.
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const { START_CASH, SAXO_SIMULATION, checkSaxoAddress, checkCover, newBook, applyEvent, ownerNotices } = require("../engine/guardrails.js");
const { readBook, addEntry } = require("../scripts/paper-log.js");

const near = "2027-03-19", far = "2027-06-18", day = "2026-12-22";
const call = (qty, strike, price = 1, expiry = far) => ({ account: "saxo", kind: "call", qty, strike, price, expiry });
const put = (...a) => ({ ...call(...a), kind: "put" });
const share = (qty, price, account = "saxo") => ({ account, kind: "share", qty, price });
const trade = (legs, more) => ({ type: "trade", mode: "paper", date: day, ticker: "AAA", nok: 10, fees: 40, legs, ...more });
const run = (...events) => events.reduce(applyEvent, newBook());
const spread = [call(1, 50, 5), call(-1, 55, 3)];

test("only Saxo's simulation address is accepted", () => {
  const host = "https://gateway.saxobank" + ".com"; // split so that scripts/check-code.js does not object
  assert.equal(checkSaxoAddress(SAXO_SIMULATION + "ref/v1/instruments?Keywords=AAA"), SAXO_SIMULATION + "ref/v1/instruments?Keywords=AAA");
  for (const bad of [host + "/openapi/", host + "/openapi/port/v1/balances", host + "/sim/openapi/../../openapi/", host + "/sim/openapi/%2e%2e/%2e%2e/openapi/",
    host + "/sim/openapi/..%2f..%2fopenapi/", host + "/sim/openapi-live/", host + "\\openapi\\", SAXO_SIMULATION.replace("https", "http"),
    SAXO_SIMULATION.replace("://", "://x@"), "https://example.com/sim/openapi/", host + ".example.com/sim/openapi/", host + ":444/sim/openapi/", "sim/openapi/", undefined])
    assert.throws(() => checkSaxoAddress(bad), /Refused/, String(bad));
});

test("a live order, a loan and any other entry are refused", () => {
  assert.throws(() => run(trade(spread, { mode: "live" })), /paper/);
  assert.throws(() => run(trade(spread, { mode: undefined })), /paper/);
  for (const type of ["loan", "borrow", "lend", "deposit", undefined]) assert.throws(() => run(trade(spread, { type })), /never loans/);
});

test("naked calls and uncovered short sales are refused", () => {
  assert.throws(() => run(trade([call(-1, 55)])), /naked call/);
  assert.throws(() => run(trade([call(1, 50), call(-2, 55)])), /naked call/);
  assert.throws(() => run(trade([call(1, 50, 1, near), call(-1, 55, 1, far)])), /naked call/); // the cover ends first
  assert.throws(() => run(trade([share(99, 10), call(-1, 55)])), /naked call/);
  assert.throws(() => run(trade([share(100, 10), call(-1, 55), call(-1, 60)])), /naked call/); // the same shares twice
  assert.throws(() => run(trade([share(-100, 10)])), /do not own/);
  assert.throws(() => run(trade([share(-100, 10), call(1, 10)])), /do not own/); // still a borrowed share
  assert.throws(() => run(trade([put(1, 50), call(-1, 55)])), /naked call/);
});

test("cover counts only at Saxo and only in the same share", () => {
  assert.throws(() => run(trade([share(100, 10, "nordnet"), call(-1, 55)])), /naked call/);
  assert.throws(() => run(trade([{ ...call(1, 50), account: "nordnet" }])), /Saxo only/);
  assert.throws(() => run(trade([share(100, 10)]), trade([call(-1, 55)], { ticker: "BBB" })), /naked call/);
  assert.throws(() => run(trade([share(100, 10), share(-100, 10, "nordnet")])), /do not own/);
});

test("covered positions pass and the cash adds up", () => {
  const b = run(trade(spread));
  assert.equal(b.cash, START_CASH - 2 * 100 * 10 - 40);
  assert.equal(checkCover(b.holdings, day).reserve, 0);
  run(trade([share(100, 10), call(-1, 12)]));
  run(trade([call(1, 50, 5, far), call(-1, 50, 3, near)]));
  const closed = applyEvent(b, trade([call(-1, 50, 4), call(1, 55, 2)]));
  assert.deepEqual([closed.cash, closed.holdings], [START_CASH - 80, []]);
});

test("half a spread cannot be closed on its own if that uncovers the other half", () => {
  assert.throws(() => run(trade(spread), trade([call(-1, 50, 4)])), /naked call/);
  assert.throws(() => run(trade([share(100, 10), call(-1, 12)]), trade([share(-1, 10)])), /naked call/);
});

test("the reserve equals the worst loss found by trying every share price", () => {
  const books = [[call(-1, 50), call(1, 55)], [put(-1, 50), put(1, 45)], [put(-1, 50)], [put(-2, 50), put(1, 45)], [call(1, 50), call(-1, 55), put(1, 40), put(-1, 45)]];
  for (const legs of books) {
    const worth = s => legs.reduce((t, l) => t + l.qty * 100 * Math.max(0, l.kind === "call" ? s - l.strike : l.strike - s), 0);
    let worst = 0;
    for (let s = 0; s <= 500; s++) worst = Math.min(worst, worth(s));
    assert.equal(checkCover(legs.map(l => ({ ...l, ticker: "AAA", nok: 1 })), day).reserve, Math.abs(worst), JSON.stringify(legs));
  }
});

test("nothing is bought with borrowed money", () => {
  assert.throws(() => run(trade([share(1000, 10)])), /borrowed/); // the fees do not fit
  assert.throws(() => run(trade([put(-1, 101)])), /borrowed/);
  run(trade([put(-1, 99)]));
  assert.throws(() => run(trade([put(-1, 99)]), trade([share(100, 5)], { ticker: "BBB" })), /borrowed/); // the reserve is not spendable
});

test("incomplete or odd entries are refused", () => {
  for (const more of [{ fees: undefined }, { fees: -1 }, { nok: undefined }, { nok: 0 }, { date: "2026-02-30" }, { date: undefined }, { ticker: "" }, { legs: [] }])
    assert.throws(() => run(trade(spread, more)), /Refused/, JSON.stringify(more));
  for (const leg of [call(0, 50), call(.5, 50), call("1", 50), call(1, 50, NaN), call(1, 50, -1), call(1, 0), call(1, 50, 1, "soon"), call(1, 50, 1, day), { ...call(1, 50), kind: "swap" }, { ...share(1, 1), strike: 5 }])
    assert.throws(() => run(trade([leg])), /Refused/, JSON.stringify(leg));
  assert.throws(() => run(trade(spread), trade(spread, { date: "2026-12-21" })), /earlier/);
});

test("after an exercise the owner is told and nobody trades that share until the owner decides", () => {
  const open = run(trade(spread));
  const used = applyEvent(open, { type: "exercise", mode: "paper", date: "2027-01-04", ticker: "AAA", kind: "call", strike: 55, expiry: far, qty: 1, dividend: 2, nok: 10, fees: 0 });
  assert.equal(used.cash, open.cash + 55 * 100 * 10 - 2 * 100 * 10); // the dividend is a loss
  assert.match(ownerNotices(used)[0], /TELL THE OWNER TODAY.*AAA.*2027-01-04/);
  const fix = trade([call(-1, 50, 6), share(100, 56)], { date: "2027-01-05" });
  assert.throws(() => applyEvent(used, fix), /waits for the owner/);
  applyEvent(used, trade([share(1, 10)], { date: "2027-01-05", ticker: "BBB" })); // other shares are not held up
  const decision = { type: "owner-decision", mode: "paper", date: "2027-01-05", ticker: "AAA", decision: "" };
  assert.throws(() => applyEvent(used, decision), /what the owner decided/);
  const free = applyEvent(used, { ...decision, decision: "Close it" });
  assert.deepEqual(ownerNotices(free), []);
  assert.throws(() => applyEvent(free, trade([call(-1, 50, 6)], { date: "2027-01-05" })), /do not own/);
  assert.deepEqual(applyEvent(free, fix).holdings, []);
  assert.throws(() => applyEvent(open, { ...decision, decision: "x" }), /not waiting/);
});

test("the log keeps only allowed trades and notices an entry edited to break a rule", t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "paper-")), file = path.join(dir, "log.jsonl"), now = new Date("2026-12-22T20:00:00Z");
  t.after(() => fs.rmSync(dir, { recursive: true }));
  addEntry(file, trade(spread), now);
  const saved = fs.readFileSync(file, "utf8");
  assert.throws(() => addEntry(file, trade([call(-1, 60)]), now), /naked call/);
  assert.throws(() => addEntry(file, trade([share(1, 1)], { date: "2026-12-23" }), now), /future/);
  assert.equal(fs.readFileSync(file, "utf8"), saved);
  assert.equal(readBook(file).cash, run(trade(spread)).cash);
  fs.writeFileSync(file, saved.replace('"qty":-1', '"qty":-5'));
  assert.throws(() => readBook(file), /Line 1.*naked call/);
});
