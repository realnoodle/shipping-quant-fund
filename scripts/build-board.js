// Turns data/raw/ into the figures for the macro board, data/raw/board.js, and into data/raw/macro-board.html,
// the page with the figures inside it. Both stay out of git. Run after scripts/download.js: node scripts/build-board.js
const fs = require("node:fs"), path = require("node:path");
const { SEGMENTS, FORCES, STRAITS, SHORTS, ORDERS } = require("../engine/universe.js");
const M = require("../engine/macro.js");
const ROOT = path.join(__dirname, ".."), RAW = path.join(ROOT, "data/raw");

const round = (x, d = 4) => (Number.isFinite(x) ? Number(x.toFixed(d)) : null);
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;

function buildBoard({ prices, ships, shorts, downloaded }) {
  const dates = prices.SPY.map(r => r[0]), adjusted = t => M.align(prices[t].map(r => [r[0], r[2]]), dates);
  const day = dates.at(-1), monthAgo = dates.at(-1 - M.WEEK * M.MONTH);
  const daily = Object.fromEntries(FORCES.map(f => [f.id, adjusted(f.id)]));
  const weeks = Object.fromEntries(FORCES.map(f => [f.id, M.weekly(daily[f.id], f.diff)]));

  const forces = FORCES.map(f => {
    const u = M.unusual(daily[f.id], M.WEEK * M.MONTH, 1260, f.diff), last = prices[f.id].findLast(r => r[0] <= day);
    return { ...f, level: round(last[1], 2), date: last[0], change: round(u.change), rank: round(u.rank, 3), days: u.days };
  });

  const history = {};
  const segments = Object.entries(SEGMENTS).map(([id, s]) => {
    const members = s.members.map(adjusted), index = M.basket(members), w = M.weekly(index), u = M.unusual(index);
    history[id] = Object.fromEntries(FORCES.map(f => {
      const size = M.link(w, weeks[f.id])?.typical; // today's typical week, so that the line ends at the figure in the table
      return [f.id, M.rolling(w, weeks[f.id], 8).map(r => [dates.at(-1 - r.weeksAgo * M.WEEK), round(r.beta * size), round(r.error * size)])];
    }));
    const drivers = { market: weeks.SPY, ...(s.freight && { freight: weeks[s.freight] }) }, cut = M.split(w, drivers);
    return {
      id, label: s.label, date: day, change: round(u.change), rank: round(u.rank, 3), days: u.days,
      members: s.members.map((name, i) => ({ name, change: round(M.unusual(members[i]).change) })).sort((a, b) => b.change - a.change),
      split: cut && { market: round(cut.parts.market), freight: s.freight ? round(cut.parts.freight) : null, rest: round(cut.rest), r2: round(cut.r2, 2), weeks: cut.n },
      links: Object.fromEntries(FORCES.map(f => {
        const l = M.link(w, weeks[f.id]);
        return [f.id, l && { move: round(l.move), error: round(l.error), typical: round(l.typical), r2: round(l.r2, 2), weeks: l.n, clear: l.clear, before: round(l.before), changed: l.changed }];
      })),
    };
  });

  const straits = STRAITS.map(name => {
    const rows = ships[name], all = rows.map(r => r[1]), avg = all.map((_, i) => (i < 27 ? NaN : mean(all.slice(i - 27, i + 1))));
    const u = M.unusual(avg, 28, 1825), months = new Map();
    rows.forEach(([d, n]) => { const k = d.slice(0, 7); (months.get(k) ?? months.set(k, []).get(k)).push(n); });
    const base = rows.filter(r => r[0] >= "2023-01-01" && r[0] < "2023-11-01").map(r => r[1]);
    return { name: name.replace(" Strait", "").replace("Strait of ", ""), date: rows.at(-1)[0], level: round(avg.at(-1), 1), change: round(u.change), rank: round(u.rank, 3),
      normal: round(mean(base), 1), tankers: round(mean(rows.slice(-28).map(r => r[2])), 1),
      months: [...months].filter(([, v]) => v.length >= 7).map(([k, v]) => [k, round(mean(v), 1)]) };
  });

  const against = Object.entries(SHORTS).map(([isin, name]) => {
    const events = shorts.find(s => s.isin === isin)?.events.map(e => [e.date.slice(0, 10), e.shortPercent]).sort((a, b) => (a[0] < b[0] ? -1 : 1)) ?? [];
    const at = d => events.filter(e => e[0] <= d).at(-1)?.[1] ?? 0;
    return { name, now: at(day), before: at(monthAgo), date: events.at(-1)?.[0] ?? null };
  }).sort((a, b) => b.now - a.now);

  return { day, monthAgo, downloaded: downloaded.today, problems: downloaded.problems, forces, segments, history, straits, shorts: against, orders: ORDERS };
}

if (require.main === module) {
  const read = f => JSON.parse(fs.readFileSync(path.join(RAW, `${f}.json`), "utf8"));
  const board = buildBoard({ prices: read("prices"), ships: read("ships"), shorts: read("shorts"), downloaded: read("downloaded") });
  const js = `const BOARD = ${JSON.stringify(board).replace(/</g, "\\u003c")};\n`;
  fs.writeFileSync(path.join(RAW, "board.js"), js);
  const tag = '<script src="../data/raw/board.js"></script>', page = path.join(ROOT, "macro-board/index.html");
  const html = fs.readFileSync(page, "utf8");
  if (!html.includes(tag)) throw new Error("macro-board/index.html no longer loads board.js the expected way");
  fs.writeFileSync(path.join(RAW, "macro-board.html"), html.replace(tag, () => `<script>${js}</script>`));
  console.log(`Board for ${board.day}, month measured from ${board.monthAgo}.`);
}
module.exports = { buildBoard };
