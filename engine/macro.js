// How the forces on the macro map move each shipping segment.
//
// Rules, fixed before the first run:
// - A "week" is five trading days counted back from the newest day. A "month" is the last four of those weeks.
// - Dates follow US shares (SPY). Another series uses its newest value on or before each date, at most five calendar days old.
// - A segment is the equal-weight average of its members' daily total returns.
// - "Usual link" is a straight-line fit of a segment's weekly move on one force, over 104 weeks.
// - A link counts as clear when its estimate is at least two standard errors from zero, and as changed when it differs
//   from the 104 weeks before by at least two standard errors.
// - The split of the last month uses sensitivities from the 104 weeks that ended before the month began.
const WEEK = 5, MONTH = 4, WINDOW = 104, MIN_WEEKS = 78, CLEAR = 2;

// Puts [[date, value], ...] on the given dates. Older than maxAge calendar days becomes NaN.
function align(rows, dates, maxAge = 5) {
  let i = -1;
  return dates.map(d => {
    while (i + 1 < rows.length && rows[i + 1][0] <= d) i++;
    return i >= 0 && Date.parse(d) - Date.parse(rows[i][0]) <= maxAge * 86400000 ? rows[i][1] : NaN;
  });
}

// Equal-weight index of several aligned price series, starting at 1. Members join when they have prices.
function basket(list) {
  const out = [1];
  for (let t = 1; t < list[0].length; t++) {
    const r = list.map(p => p[t] / p[t - 1] - 1).filter(Number.isFinite);
    out.push(r.length ? out[t - 1] * (1 + r.reduce((a, b) => a + b, 0) / r.length) : out[t - 1]);
  }
  return out;
}

// Changes over non-overlapping weeks, oldest first, the last ending on the newest day. Log changes, or points when diff is true.
function weekly(values, diff = false) {
  const out = [];
  for (let t = values.length - 1; t >= WEEK; t -= WEEK) out.push(diff ? values[t] - values[t - WEEK] : Math.log(values[t] / values[t - WEEK]));
  return out.reverse();
}

// The change over the last `span` days, and the share of earlier changes of the same length that were smaller in size.
// It compares with at most `look` earlier days and never with later ones.
function unusual(values, span = WEEK * MONTH, look = 1260, diff = false) {
  const change = t => (diff ? values[t] - values[t - span] : values[t] / values[t - span] - 1), end = values.length - 1, past = [];
  for (let t = Math.max(span, end - look); t < end; t++) if (Number.isFinite(change(t))) past.push(Math.abs(change(t)));
  const now = change(end);
  return { change: now, rank: past.length && Number.isFinite(now) ? past.filter(x => x < Math.abs(now)).length / past.length : NaN, days: past.length };
}

function invert(m) {
  const n = m.length, a = m.map((row, i) => [...row, ...row.map((_, j) => (i === j ? 1 : 0))]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(a[r][i]) > Math.abs(a[p][i])) p = r;
    [a[i], a[p]] = [a[p], a[i]];
    if (!(Math.abs(a[i][i]) > 1e-14)) return null;
    const d = a[i][i];
    a[i] = a[i].map(x => x / d);
    for (let r = 0; r < n; r++) if (r !== i) { const f = a[r][i]; a[r] = a[r].map((x, k) => x - f * a[i][k]); }
  }
  return a.map(row => row.slice(n));
}

// Least squares with an intercept. xs is a list of columns. Standard errors allow for changing volatility (HC1).
function regress(y, xs) {
  const rows = y.map((v, i) => [v, 1, ...xs.map(x => x[i])]).filter(r => r.every(Number.isFinite)), n = rows.length, k = xs.length + 1;
  if (n <= k) return null;
  const X = rows.map(r => r.slice(1)), Y = rows.map(r => r[0]), sum = f => rows.reduce((s, _, i) => s + f(i), 0);
  const idx = [...Array(k).keys()], inv = invert(idx.map(a => idx.map(b => sum(i => X[i][a] * X[i][b]))));
  if (!inv) return null;
  const xy = idx.map(a => sum(i => X[i][a] * Y[i])), beta = idx.map(a => idx.reduce((s, b) => s + inv[a][b] * xy[b], 0));
  const e = Y.map((v, i) => v - idx.reduce((s, a) => s + beta[a] * X[i][a], 0));
  const meat = idx.map(a => idx.map(b => sum(i => e[i] ** 2 * X[i][a] * X[i][b])));
  const se = idx.map(a => Math.sqrt((n / (n - k)) * idx.reduce((s, b) => s + idx.reduce((u, c) => u + inv[a][b] * meat[b][c] * inv[c][a], 0), 0)));
  const mean = Y.reduce((a, b) => a + b, 0) / n, total = Y.reduce((s, v) => s + (v - mean) ** 2, 0);
  return { n, beta, se, r2: 1 - e.reduce((s, v) => s + v * v, 0) / total };
}

const deviation = list => {
  const v = list.filter(Number.isFinite), m = v.reduce((a, b) => a + b, 0) / v.length;
  return Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / (v.length - 1));
};

// Link between a segment and one force: the segment's usual move in a week when the force makes a typical rise (one standard deviation).
function link(segment, force, end = segment.length) {
  const fit = to => {
    if (to < MIN_WEEKS) return null;
    const cut = a => a.slice(Math.max(0, to - WINDOW), to), r = regress(cut(segment), [cut(force)]);
    return r && r.n >= MIN_WEEKS ? r : null;
  };
  const now = fit(end), before = fit(end - WINDOW);
  if (!now) return null;
  const size = deviation(force.slice(Math.max(0, end - WINDOW), end));
  const gap = before && (now.beta[1] - before.beta[1]) / Math.hypot(now.se[1], before.se[1]);
  return { move: now.beta[1] * size, error: now.se[1] * size, typical: size, r2: now.r2, n: now.n, clear: Math.abs(now.beta[1] / now.se[1]) >= CLEAR,
    before: before ? before.beta[1] * size : null, changed: gap === null ? null : Math.abs(gap) >= CLEAR };
}

// The link measured again every `step` weeks, oldest first, for showing how it moves over time.
function rolling(segment, force, step = 4) {
  const out = [];
  for (let end = segment.length; end >= MIN_WEEKS; end -= step) {
    const from = Math.max(0, end - WINDOW), r = regress(segment.slice(from, end), [force.slice(from, end)]);
    if (r && r.n >= MIN_WEEKS) out.push({ weeksAgo: segment.length - end, beta: r.beta[1], error: r.se[1] });
  }
  return out.reverse();
}

// Splits the segment's move over the last month into the part each driver usually explains and the rest.
// The parts add up to the total move.
function split(segment, drivers) {
  const from = segment.length - MONTH, names = Object.keys(drivers), past = a => a.slice(Math.max(0, from - WINDOW), from);
  const r = regress(past(segment), names.map(n => past(drivers[n])));
  if (!r || r.n < MIN_WEEKS) return null;
  const add = a => a.slice(from).reduce((s, x) => s + x, 0), log = add(segment), total = Math.expm1(log);
  const scale = Math.abs(log) < 1e-9 ? 1 : total / log, parts = {}, betas = {};
  names.forEach((n, i) => { betas[n] = r.beta[i + 1]; parts[n] = scale * r.beta[i + 1] * add(drivers[n]); });
  return { total, parts, rest: total - Object.values(parts).reduce((a, b) => a + b, 0), betas, n: r.n, r2: r.r2 };
}
if (typeof module !== "undefined") module.exports = { WEEK, MONTH, WINDOW, align, basket, weekly, unusual, regress, link, rolling, split };
