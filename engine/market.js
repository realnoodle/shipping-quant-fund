// Market data table: { dates: ["1990-01-02", ...], cols: { SPX: Float64Array, ... } }. A blank cell becomes NaN.
function parseMarket(csv) {
  const [head, ...rows] = csv.trim().split(/\r?\n/), names = head.split(",").slice(1);
  const dates = [], cols = Object.fromEntries(names.map(n => [n, new Float64Array(rows.length)]));
  rows.forEach((row, i) => {
    const c = row.split(",");
    dates.push(c[0]);
    names.forEach((n, j) => { cols[n][i] = c[j + 1] === "" || c[j + 1] === undefined ? NaN : +c[j + 1]; });
  });
  return { dates, cols };
}
if (typeof module !== "undefined") module.exports = { parseMarket };
