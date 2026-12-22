// The fund's hard rules: paper only, no loans, nothing sold without cover. Every check throws when it refuses.
// The loss limits (3%, 15% and 25%) are not here. They belong to issue 12.
const START_CASH = 100000; // NOK, pretend money
const SAXO_SIMULATION = "https://gateway.saxobank.com/sim/openapi/";
const refuse = why => { throw new Error(`Refused: ${why}`); };

// Returns the address if it is inside Saxo's simulation. Call it on every Saxo address, and do not follow redirects.
function checkSaxoAddress(address) {
  let u;
  try { u = new URL(address); } catch { refuse("not a complete web address"); }
  const sim = new URL(SAXO_SIMULATION);
  if (u.origin !== sim.origin || u.username || u.password || !u.pathname.startsWith(sim.pathname)) refuse("only Saxo's simulation address may be used");
  if (u.pathname.includes("%")) refuse("encoded characters could hide another address"); // such as ..%2f
  return u.href;
}

const isDate = d => typeof d === "string" && /^\d{4}-\d\d-\d\d$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().startsWith(d);
const isAmount = x => Number.isFinite(x) && x >= 0;
const size = kind => (kind === "share" ? 1 : 100); // one option contract covers 100 shares
const sameItem = (a, b) => ["ticker", "account", "kind", "strike", "expiry"].every(k => a[k] === b[k]);

// Finds cover for everything sold. Each share and each bought option is used once, and only inside the Saxo account.
// reserve: the cash in NOK that must stay untouched to pay the worst case of what was sold, Infinity if there is no worst case.
function checkCover(holdings, date) {
  const problems = [];
  let reserve = 0;
  for (const ticker of new Set(holdings.map(h => h.ticker))) {
    const mine = holdings.filter(h => h.ticker === ticker), saxo = mine.filter(h => h.account === "saxo");
    const live = saxo.filter(h => h.kind !== "share" && h.qty > 0 && h.expiry >= date).map(h => ({ ...h, left: h.qty }));
    for (const s of mine.filter(h => h.kind === "share" && h.qty < 0)) {
      problems.push(`${ticker}: shares sold that we do not own`);
      let need = -s.qty;
      for (const c of live.filter(h => h.kind === "call").sort((a, b) => a.strike - b.strike)) {
        const n = Math.min(c.left, Math.ceil(need / 100));
        c.left -= n; need -= n * 100; reserve += n * 100 * c.strike * c.nok;
        if (need <= 0) break;
      }
      if (need > 0) reserve = Infinity;
    }
    const shares = saxo.filter(h => h.kind === "share").reduce((t, h) => t + h.qty, 0);
    if (shares >= 100) live.push({ kind: "call", strike: 0, expiry: "9999-12-31", left: Math.floor(shares / 100) });
    // Latest expiry first: whatever can cover it can also cover the earlier ones, so no cover is wasted.
    const sold = saxo.filter(h => h.kind !== "share" && h.qty < 0).sort((a, b) => (a.expiry < b.expiry ? 1 : -1));
    for (const s of sold) {
      const gap = h => Math.max(0, s.kind === "call" ? h.strike - s.strike : s.strike - h.strike); // worst loss per share
      let need = -s.qty;
      const cover = live.filter(h => h.kind === s.kind && h.expiry >= s.expiry).sort((a, b) => gap(a) - gap(b) || b.strike - a.strike);
      for (const h of cover) {
        const n = Math.min(h.left, need);
        h.left -= n; need -= n; reserve += n * 100 * gap(h) * s.nok;
      }
      if (!need) continue;
      if (s.kind === "put") reserve += need * 100 * s.strike * s.nok; // cash set aside to buy the shares
      else { reserve = Infinity; problems.push(`${ticker}: naked call at ${s.strike}`); }
    }
  }
  return { problems, reserve };
}

const newBook = () => ({ cash: START_CASH, date: "", holdings: [], waiting: {} });

function move(book, item, qty, nok) {
  const old = book.holdings.find(h => sameItem(h, item)), total = (old?.qty ?? 0) + qty;
  book.holdings = book.holdings.filter(h => h !== old);
  if (total) book.holdings.push({ ticker: item.ticker, account: item.account, kind: item.kind, strike: item.strike, expiry: item.expiry, qty: total, nok });
}

function trade(book, e) {
  if (book.waiting[e.ticker]) refuse(`${e.ticker} waits for the owner's decision after the exercise on ${book.waiting[e.ticker]}`);
  if (!Array.isArray(e.legs) || !e.legs.length) refuse("a trade needs at least one leg");
  let closing = true;
  for (const l of e.legs) {
    if (!["share", "call", "put"].includes(l.kind)) refuse(`unknown kind "${l.kind}"`);
    if (!["saxo", "nordnet"].includes(l.account)) refuse("the account must be saxo or nordnet");
    if (l.account === "nordnet" && l.kind !== "share") refuse("options are held at Saxo only");
    if (!Number.isInteger(l.qty) || !l.qty) refuse("a quantity must be a whole number, below zero when selling");
    if (!isAmount(l.price)) refuse("a price is missing or below zero");
    if (l.kind === "share" ? l.strike !== undefined || l.expiry !== undefined : !(Number.isFinite(l.strike) && l.strike > 0 && isDate(l.expiry))) refuse("an option needs a strike and an expiry date, a share has neither");
    const item = { ...l, ticker: e.ticker }, before = book.holdings.find(h => sameItem(h, item))?.qty ?? 0;
    const closes = before * l.qty < 0 && Math.abs(l.qty) <= Math.abs(before);
    if (!closes && l.kind !== "share" && l.expiry <= e.date) refuse("the option has expired or expires today");
    closing &&= closes;
    move(book, item, l.qty, e.nok);
    book.cash -= l.qty * l.price * size(l.kind) * e.nok;
  }
  book.cash -= e.fees;
  const own = checkCover(book.holdings.filter(h => h.ticker === e.ticker), e.date);
  if (own.problems.length) refuse(own.problems.join("; "));
  // Closing frees the reserve, so it only has to be affordable. Anything else must leave the reserve whole.
  const reserve = closing ? 0 : checkCover(book.holdings, e.date).reserve;
  if (book.cash - reserve < -1e-6) refuse("this would need borrowed money: the cash left does not cover the worst case of what was sold");
}

// Someone used an option that we sold. It has already happened, so it is recorded, never refused for its result.
// dividend: what we owe per share because the exercise came before the ex-dividend date, otherwise 0.
function exercise(book, e) {
  if (!["call", "put"].includes(e.kind) || !Number.isInteger(e.qty) || e.qty < 1 || !isAmount(e.dividend)) refuse("an exercise needs call or put, the number of contracts and the dividend owed per share, 0 if none");
  const item = { ticker: e.ticker, account: "saxo", kind: e.kind, strike: e.strike, expiry: e.expiry };
  if (!(book.holdings.find(h => sameItem(h, item))?.qty <= -e.qty)) refuse("no such sold option in the book");
  const shares = e.qty * 100 * (e.kind === "call" ? -1 : 1);
  move(book, item, e.qty, e.nok);
  move(book, { ticker: e.ticker, account: "saxo", kind: "share" }, shares, e.nok);
  book.cash -= (shares * e.strike + e.qty * 100 * e.dividend) * e.nok + e.fees;
  book.waiting[e.ticker] = e.date;
}

// Returns the book after one log entry, or throws. The book given to it is not changed.
function applyEvent(before, e) {
  if (e?.mode !== "paper") refuse('every entry must say mode "paper"');
  if (!["trade", "exercise", "owner-decision"].includes(e.type)) refuse(`"${e.type}" is not allowed. The log takes paper trades, exercises and the owner's decisions, never loans, lending or deposits`);
  if (!isDate(e.date) || e.date < before.date) refuse("the date is missing or earlier than the last entry");
  if (typeof e.ticker !== "string" || !e.ticker) refuse("the ticker is missing");
  const book = { ...before, date: e.date, waiting: { ...before.waiting } };
  if (e.type === "owner-decision") {
    if (!book.waiting[e.ticker]) refuse(`${e.ticker} is not waiting for a decision`);
    if (typeof e.decision !== "string" || !e.decision.trim()) refuse("write down what the owner decided");
    delete book.waiting[e.ticker];
    return book;
  }
  if (!(Number.isFinite(e.nok) && e.nok > 0)) refuse("nok is missing: kroner per unit of the currency the prices are in");
  if (!isAmount(e.fees)) refuse("the fees are missing, in NOK");
  (e.type === "trade" ? trade : exercise)(book, e);
  return book;
}

// What the owner has to be told today. Empty when nothing waits.
const ownerNotices = book => Object.entries(book.waiting).map(([ticker, date]) => `TELL THE OWNER TODAY: a sold ${ticker} option was exercised on ${date}. No agent may trade ${ticker} until the owner has decided.`);

if (typeof module !== "undefined") module.exports = { START_CASH, SAXO_SIMULATION, checkSaxoAddress, checkCover, newBook, applyEvent, ownerNotices };
