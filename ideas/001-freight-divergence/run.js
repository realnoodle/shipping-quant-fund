// Runs idea 1 on the prices that scripts/download.js saved. Later prices are dropped here. No network.
const fs = require("node:fs"), path = require("node:path");
const { FUND, SHARES, buildTable, runRule, summarise } = require("./divergence.js");
const END = "2026-12-18", prices = JSON.parse(fs.readFileSync(path.join(__dirname, "../../data/raw/prices.json"), "utf8"));
const series = Object.fromEntries([FUND, ...SHARES].map(s => [s, Object.fromEntries(prices[s].filter(r => r[0] <= END).map(([date, , adjusted]) => [date, adjusted]))]));
const data = buildTable(series, END), { firstExpiry, months, excluded, untested } = runRule(data), r = summarise(months);
const pc = x => (100 * x).toFixed(2) + "%";
const line = (name, c) => console.log(`${name}: signal ${pc(c.A)} (sd ${pc(c.a)}, n ${c.n}), other ${pc(c.B)} (sd ${pc(c.b)}, m ${c.m}), gap ${pc(c.A - c.B)}, uncertainty ${pc(c.se)}, t ${c.t.toFixed(3)}`);
console.log(`Trading dates ${data.dates[0]} to ${data.dates.at(-1)}: ${data.dates.length}. First expiry ${firstExpiry}`);
console.log(`Tested months ${months.length}: signals ${months[0].date} to ${months.at(-1).date}, last bought ${months.at(-1).entry}, sold ${months.at(-1).exit}. Left out ${excluded.length}`);
console.log(`VERDICT: ${r.verdict}`);
line("After costs", r.main); line("Before costs", r.beforeCosts); line("Without best trade", r.withoutBest);
console.log(`Holding every month: ${pc(r.hold.mean)} (sd ${pc(r.hold.sd)}, ${r.hold.n} months). Same trade every month after costs: ${pc(r.everyMonth.mean)}`);
console.log(`Gained after costs: ${r.gained} of ${r.main.n}. Worst before costs ${r.worst.date} ${pc(r.worst.ret)}, best ${r.best.date} ${pc(r.best.ret)}`);
for (const s of SHARES) line(s, r.perShare[s]);
console.log("Signal trades before costs:"); for (const m of months.filter(m => m.on)) console.log(`  ${m.date} freight ${pc(m.F)} shares ${pc(m.S)} | ${m.entry} to ${m.exit} ${pc(m.ret)}`);
console.log("Not testable yet:"); for (const m of untested) console.log(`  ${m.date} ${m.excluded ? "left out" : `freight ${pc(m.F)} shares ${pc(m.S)} signal ${m.on ? "ON" : "off"}`}`);
const notes = [...months, ...excluded, ...untested].flatMap(m => m.notes);
console.log(`Missing-data rules used: ${notes.length}`); notes.forEach(n => console.log("  " + n));
