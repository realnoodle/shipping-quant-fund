// Monthly option expiries: the third Friday, or the last trading day before it when that is a holiday. Python code uses fund/expiry.py; this one stays for idea 1.
function thirdFriday(year, month) { // month is 1 to 12
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  return new Date(Date.UTC(year, month - 1, 15 + (5 - first + 7) % 7)).toISOString().slice(0, 10);
}

// Row numbers of the expiries in a sorted list of trading dates. Months that the data does not fully reach are left out.
function expiryRows(dates) {
  const out = [], [y0, m0] = dates[0].split("-").map(Number), end = dates.at(-1);
  for (let y = y0, m = m0, i = 0; ; m === 12 ? (y++, m = 1) : m++) {
    const f = thirdFriday(y, m);
    if (f > end) return out;
    while (i + 1 < dates.length && dates[i + 1] <= f) i++;
    if (dates[i] <= f) out.push(i);
  }
}
if (typeof module !== "undefined") module.exports = { thirdFriday, expiryRows };
