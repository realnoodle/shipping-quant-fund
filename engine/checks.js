// Checks one downloaded series: rows is [[date, value], ...]. Returns a list of problems, empty when all is well.
// tradingDays: dates the series should have, such as those of a share on the same exchange. Weekend rows are then a problem too.
// maxSame: longest allowed run of one unchanged value. A longer run suggests that nothing was traded.
const DAY = 86400000;
function checkSeries(rows, { today, maxGapDays = 7, maxAgeDays = 5, tradingDays = null, maxSame = Infinity }) {
  if (!rows.length) return ["no data"];
  const out = [], days = (a, b) => (Date.parse(b) - Date.parse(a)) / DAY, newest = rows.at(-1)[0];
  let same = 1;
  rows.forEach(([date, value], i) => {
    if (!Number.isFinite(value)) out.push(`no number on ${date}`);
    if (tradingDays && [0, 6].includes(new Date(date).getUTCDay())) out.push(`weekend row ${date}`);
    if (!i) return;
    const gap = days(rows[i - 1][0], date);
    if (gap === 0) out.push(`duplicate day ${date}`);
    else if (gap < 0) out.push(`out of order at ${date}`);
    else if (gap > maxGapDays) out.push(`gap of ${gap} days before ${date}`);
    same = value === rows[i - 1][1] ? same + 1 : 1;
    if (same === maxSame + 1) out.push(`unchanged for more than ${maxSame} days at ${date}`);
  });
  if (tradingDays) {
    const have = new Set(rows.map(r => r[0]));
    for (const d of tradingDays) if (d > rows[0][0] && d < newest && !have.has(d)) out.push(`missing trading day ${d}`);
  }
  const age = days(newest, today);
  if (age > maxAgeDays) out.push(`stale: newest is ${newest}, ${age} days old`);
  return out;
}
if (typeof module !== "undefined") module.exports = { checkSeries };
