// Options maths with no page code: Black-Scholes-Merton pricing, payoff analysis, probabilities, formulas.
// Amounts are per share; the page multiplies by contract size and number of contracts.
const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);

// Normal distribution function (Hart / West double-precision approximation).
function cdf(x) {
  if (x === Infinity) return 1;
  if (x === -Infinity) return 0;
  const a = Math.abs(x);
  let c = 0;
  if (a <= 37) {
    const e = Math.exp(-a * a / 2);
    if (a < 7.07106781186547) {
      const n = ((((((3.52624965998911e-2 * a + .700383064443688) * a + 6.37396220353165) * a + 33.912866078383) * a + 112.079291497871) * a + 221.213596169931) * a + 220.206867912376);
      const d = (((((((8.83883476483184e-2 * a + 1.75566716318264) * a + 16.064177579207) * a + 86.7807322029461) * a + 296.564248779674) * a + 637.333633378831) * a + 793.826512519948) * a + 440.413735824752);
      c = e * n / d;
    } else c = e / (a + 1 / (a + 2 / (a + 3 / (a + 4 / (a + .65))))) / 2.506628274631;
  }
  return x > 0 ? 1 - c : c;
}

// Price and Greeks. T in years; r, q, v as decimals. Theta is per calendar day, vega and rho per percentage point.
function bsm(type, S, K, T, r, q, v) {
  const w = type === "C" ? 1 : -1;
  if (T <= 1e-9) return { price: Math.max(w * (S - K), 0), delta: w * (S - K) > 0 ? w : 0, gamma: 0, theta: 0, vega: 0, rho: 0, itm: w * (S - K) > 0 ? 1 : 0 };
  if (v <= 1e-9) { // no volatility: worth its discounted forward payoff, or nothing
    const fs = S * Math.exp(-q * T), fk = K * Math.exp(-r * T), on = w * (fs - fk) > 0 ? 1 : 0, d = on ? w * Infinity : fs === fk ? 0 : -w * Infinity;
    return { d1: d, d2: d, itm: on, price: on * w * (fs - fk), delta: on * w * Math.exp(-q * T), gamma: 0, theta: on * w * (q * fs - r * fk) / 365, vega: 0, rho: on * w * T * fk / 100 };
  }
  const s = v * Math.sqrt(T), d1 = (Math.log(S / K) + (r - q + v * v / 2) * T) / s, d2 = d1 - s;
  const eq = Math.exp(-q * T), er = Math.exp(-r * T), n1 = cdf(w * d1), n2 = cdf(w * d2);
  return { d1, d2, itm: n2,
    price: w * (S * eq * n1 - K * er * n2),
    delta: w * eq * n1,
    gamma: eq * pdf(d1) / (S * s),
    theta: (-S * eq * pdf(d1) * v / (2 * Math.sqrt(T)) - w * r * K * er * n2 + w * q * S * eq * n1) / 365,
    vega: S * eq * pdf(d1) * Math.sqrt(T) / 100,
    rho: w * K * T * er * n2 / 100 };
}

// Volatility that reproduces a quoted premium, or null if none does.
function impliedVol(type, S, K, T, r, q, price) {
  let lo = 1e-4, hi = 5;
  if (!(price > bsm(type, S, K, T, r, q, lo).price) || price > bsm(type, S, K, T, r, q, hi).price) return null;
  for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; bsm(type, S, K, T, r, q, m).price < price ? lo = m : hi = m; }
  return (lo + hi) / 2;
}

function defaultStrike(S, off) {
  const raw = S * .005, p = 10 ** Math.floor(Math.log10(raw) + 1e-9), step = [1, 2.5, 5, 10].map(x => x * p).find(x => x >= raw * .999);
  return +(Math.round(S * (1 + off / 100) / step) * step).toFixed(6);
}

// Linear expressions such as B - A - debit, kept as {symbol: coefficient}.
const addTo = (v, k, c) => { v[k] = (v[k] || 0) + c; };
const scale = (v, m) => Object.fromEntries(Object.entries(v).map(([k, c]) => [k, c * m]));
const valueOf = (v, sym) => Object.entries(v).reduce((t, [k, c]) => t + c * sym[k], 0);

// inp: S, iv, days, far, r, q (percent), own, mu, vol (percent), strikes {A: n}, prem {legIndex: n}
function analyse(st, inp) {
  const { S } = inp, r = inp.r / 100, q = inp.q / 100, iv = inp.iv / 100, T = inp.days / 365, Tf = Math.max(inp.far, inp.days + 1) / 365;
  const mu = inp.own ? inp.mu / 100 : r - q, vol = inp.own ? inp.vol / 100 : iv;
  const K = {}, warn = [];
  for (const k in st.offs) K[k] = inp.strikes?.[k] > 0 ? inp.strikes[k] : defaultStrike(S, st.offs[k]);
  const letters = Object.keys(K);
  if (letters.some((k, i) => i && K[k] <= K[letters[i - 1]])) warn.push("The strikes are not in A to D order, so this no longer behaves like the strategy it is named after.");
  const legs = st.legs.map((l, i) => {
    if (l.type === "S") return { ...l, i, prem: S, greeks: { delta: 1, gamma: 0, theta: 0, vega: 0, rho: 0 } };
    const t = l.far ? Tf : T, model = bsm(l.type, S, K[l.k], t, r, q, iv).price, given = inp.prem?.[i];
    let prem = model, v = iv;
    if (given >= 0) {
      prem = given; v = impliedVol(l.type, S, K[l.k], t, r, q, given);
      if (v === null) { v = iv; warn.push(`The premium entered for the ${l.type === "C" ? "call" : "put"} at ${l.k} is outside what this pricing model can explain, so check it. Values before expiry use the general volatility instead.`); }
    }
    return { ...l, i, K: K[l.k], T: t, model, prem, own: given >= 0, v, greeks: bsm(l.type, S, K[l.k], t, r, q, v) };
  });
  const opts = legs.filter(l => l.type !== "S"), shares = legs.filter(l => l.type === "S").reduce((t, l) => t + l.q, 0);
  const net = opts.reduce((t, l) => t + l.q * l.prem, 0), outlay = net + shares * S, multi = opts.some(l => l.far);
  const divs = t => S * (1 - Math.exp(-q * t)) * Math.exp(r * t); // dividends received per share, with interest
  // Profit per share if the stock is at x after t years.
  const pnl = (x, t = T) => shares * (x - S + divs(t)) - net + opts.reduce((s, l) => s + l.q * (l.T - t <= 1e-9 ? Math.max(l.type === "C" ? x - l.K : l.K - x, 0) : bsm(l.type, Math.max(x, 1e-9), l.K, l.T - t, r, q, l.v).price), 0);

  const sym = { ...K, S0: S, debit: net, credit: -net, div: divs(T) };
  const base = () => { const v = {}; if (net >= 0) v.debit = -1; else v.credit = 1; if (shares) { v.S0 = -shares; if (q) v.div = shares; } return v; };
  const slopeUp = shares + opts.filter(l => l.type === "C").reduce((t, l) => t + l.q, 0);
  // P/L at a point as an expression in the strikes. m is the slope kept apart, for solving breakevens.
  const segment = x => { const v = base(); let m = shares; for (const l of opts) { const on = l.type === "C" ? x > l.K : x < l.K; if (!on) continue; const w = l.type === "C" ? 1 : -1; m += w * l.q; addTo(v, l.k, -w * l.q); } return { v, m }; };
  const kinks = [...new Set(Object.values(K))].sort((a, b) => a - b), letterAt = x => letters.find(k => K[k] === x);
  let best, worst, even = [];
  if (!multi) {
    const pts = [0, ...kinks].map(x => { const { v, m } = segment(x); if (x) addTo(v, letterAt(x), m); return { x, y: pnl(x), v }; });
    const size = p => Object.values(p.v).filter(c => c).length;
    const pick = s => pts.reduce((a, b) => s * b.y > s * a.y + 1e-9 || (Math.abs(b.y - a.y) < 1e-9 && size(b) < size(a)) ? b : a);
    best = pick(1); worst = pick(-1);
    const edges = [0, ...kinks, Infinity];
    for (let i = 0; i < edges.length - 1; i++) {
      const a = edges[i], b = edges[i + 1], { v, m } = segment(b === Infinity ? a + 1 : (a + b) / 2);
      if (Math.abs(m) < 1e-9) continue;
      const x = -valueOf(v, sym) / m;
      if (x > a - 1e-9 && x < b && x > 0 && !even.some(e => Math.abs(e.x - x) < 1e-7)) even.push({ x, v: scale(v, -Math.sign(m)), div: Math.abs(m) });
    }
  } else {
    // A later leg still has time value at the first expiry, so these are found by search, up to a five standard
    // deviation rise. Further out, a European call on a dividend payer drifts below its exercise value, which a
    // real holder would avoid by exercising.
    const cap = Math.max(S * Math.exp(5 * Math.max(iv, vol) * Math.sqrt(T)), kinks.at(-1) * 1.2);
    const xs = [...new Set([...Array.from({ length: 2400 }, (_, i) => cap * (i + .5) / 2400), ...kinks])].sort((a, b) => a - b), ys = xs.map(x => pnl(x));
    const ext = s => { let j = 0; ys.forEach((y, i) => { if (s * y > s * ys[j]) j = i; }); return { x: xs[j], y: ys[j] }; };
    best = ext(1); worst = ext(-1);
    for (let i = 1; i < xs.length; i++) if (ys[i - 1] * ys[i] < 0) {
      let a = xs[i - 1], b = xs[i]; for (let n = 0; n < 60; n++) { const m = (a + b) / 2; pnl(m) * pnl(a) > 0 ? a = m : b = m; } even.push({ x: (a + b) / 2 });
    }
  }
  if (slopeUp > 0) best = { x: Infinity, y: Infinity }; if (slopeUp < 0) worst = { x: Infinity, y: -Infinity };

  // Probabilities: the stock at expiry is lognormal with drift mu and volatility vol.
  const sd = vol * Math.sqrt(T), drift = (mu - vol * vol / 2) * T, z = x => x <= 0 ? -Infinity : x === Infinity ? Infinity : (Math.log(x / S) - drift) / sd;
  const below = x => cdf(z(x)), at = u => S * Math.exp(drift + sd * u);
  const cuts = [0, ...even.map(e => e.x), Infinity], zones = [];
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = cuts[i], b = cuts[i + 1], win = pnl(b === Infinity ? Math.max(a * 1.5, S * 2, a + 1) : (a + b) / 2) > 1e-9, last = zones.at(-1);
    if (last && last.win === win) last.b = b; else zones.push({ a, b, win });
  }
  const pop = zones.filter(o => o.win).reduce((t, o) => t + below(o.b) - below(o.a), 0);
  const N = 4000, h = 16 / N, sample = [];
  let mean = 0, full = 0, top = 0;
  for (let i = 0; i <= N; i++) {
    const u = -8 + i * h, p = pdf(u) * h * (i % N ? 1 : .5), y = pnl(at(u));
    mean += p * y; sample.push([y, p]);
    if (y < worst.y + 1e-6 * S) full += p; if (y > best.y - 1e-6 * S) top += p;
  }
  sample.sort((a, b) => a[0] - b[0]);
  let acc = 0, tail = 0, var95 = 0;
  for (const [y, p] of sample) { const w = Math.min(p, .05 - acc); if (w <= 0) break; acc += w; tail += w * y; var95 = y; }
  const ev = Math.exp(-r * T) * (mean + outlay) - outlay;
  const greeks = {}; for (const g of ["delta", "gamma", "theta", "vega", "rho"]) greeks[g] = legs.reduce((t, l) => t + l.q * l.greeks[g], 0);
  return { st, legs, opts, shares, K, net, outlay, multi, pnl, sym, base: base(), best, worst, even, zones, pop, ev, mean, full, top, var95, cvar: tail / .05, greeks, slopeUp, below, at, z, sd, drift, T, Tf, mu, vol, r, q, iv, S, warn,
    density: x => pdf(z(x)) / (x * sd) };
}
if (typeof module !== "undefined") module.exports = { bsm, impliedVol, analyse, cdf, valueOf, defaultStrike };
