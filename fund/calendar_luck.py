"""Does a monthly rule still work when it decides on other days of the month? The rule for this check is in docs/agents.md."""
from math import sqrt
from statistics import mean, stdev

from fund.expiry import is_expiry
from fund.paper import run

SHIFTS = range(-10, 11)  # trading days from the monthly expiry, about one month in all
MARK = 1.96  # the mark for a single try


def shifted(days, shift):
    """The trading days that lie `shift` trading days from a monthly expiry. Expiries are known in advance, so this uses no future data."""
    trading = set(days)
    expiries = [i for i, d in enumerate(days) if is_expiry(d, trading.__contains__)]
    return {days[i + shift] for i in expiries if 0 <= i + shift < len(days)}


def calendar_luck(signal, other, days, closes, groups, *, start, **settings):
    """Runs signal and other on each shifted date. settings: cash, amount and cost, as in paper.run.
    Returns the t of the average version, the t of each version by shift, and the number of months."""
    dates = {s: shifted(days, s) for s in SHIFTS}
    first = days[days.index(max(min(d for d in dates[s] if d >= start) for s in SHIFTS)) + 1]
    profits = {}
    for which, rule in (("signal", signal), ("other", other)):
        for s in SHIFTS:
            values = run(rule, days, closes, groups, start=start, decide=dates[s], **settings)["values"]
            profits[which, s] = [b - a for (_, a), (_, b) in zip(values, values[1:])]
    dated = [d for d in days if d >= start][1:]
    # Full months only: from the month after the last version has traded for the first time, up to the last month but one.
    month = lambda d: (d.year, d.month)
    keep = [i for i, d in enumerate(dated) if month(first) < month(d) < month(days[-1])]
    months = [month(dated[i]) for i in keep]
    cut = lambda which, s: [profits[which, s][i] for i in keep]
    average = lambda which: [mean(day) for day in zip(*(cut(which, s) for s in SHIFTS))]
    return {"t": t_value(average("signal"), average("other"), months), "months": len(set(months)),
            "versions": {s: t_value(cut("signal", s), cut("other", s), months) for s in SHIFTS}}


def t_value(ours, theirs, months):
    """t of the monthly differences between two series of daily profits, each divided by its own standard deviation."""
    a, b, sums = stdev(ours), stdev(theirs), {}
    for x, y, m in zip(ours, theirs, months):
        sums[m] = sums.get(m, 0) + (x / a if a else 0) - (y / b if b else 0)
    spread = stdev(sums.values())
    return mean(sums.values()) / spread * sqrt(len(sums)) if spread else 0.0
