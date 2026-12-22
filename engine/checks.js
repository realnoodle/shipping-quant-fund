// Checks one downloaded series: rows is [[date, value], ...]. Returns a list of problems, empty when all is well.
const DAY = 86400000;
function checkSeries(rows, { today, maxGapDays = 7, maxAgeDays = 5 }) {
  if (!rows.length) return ["no data"];
  const out = [], days = (a, b) => (Date.parse(b) - Date.parse(a)) / DAY;
  rows.forEach(([date, value], i) => {
    if (!Number.isFinite(value)) out.push(`no number on ${date}`);
    if (!i) return;
    const gap = days(rows[i - 1][0], date);
    if (gap === 0) out.push(`duplicate day ${date}`);
    else if (gap < 0) out.push(`out of order at ${date}`);
    else if (gap > maxGapDays) out.push(`gap of ${gap} days before ${date}`);
  });
  const age = days(rows.at(-1)[0], today);
  if (age > maxAgeDays) out.push(`stale: newest is ${rows.at(-1)[0]}, ${age} days old`);
  return out;
}
if (typeof module !== "undefined") module.exports = { checkSeries };
