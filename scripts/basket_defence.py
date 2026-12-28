"""The figures in the basket's defence. Run: node scripts/download.js, then python3 -m scripts.basket_defence

Background, not a try: the basket claims no edge and cannot pass or fail here. What is reported was fixed on 23 December 2026 before the first run:
the basket with a full reset every month, in kroner since December 2016, against the same money in the S&P 500 (SPY) with the same dates and costs.
"""
import json
from datetime import date
from statistics import correlation, fmean, median, quantiles, stdev

from fund.calendar_luck import t_value
from fund.expiry import is_expiry
from fund.monitor import LIMITS, LOSS_ON_A_SHARE, average_paid
from fund.paper import run
from fund.signals import basket
from fund.universe import BASKET
from scripts.paper import PAST, SETTINGS, in_kroner, load, RAW

RESET = {**SETTINGS, "top_up": True, "stop_buying_at": 0}  # the basket's first rule, a full reset every month, which the tests of ideas keep


def changes(values, step):
    return [b - a for a, b in zip(values, values[step:])]


def deepest_fall(values):
    peak, worst = values[0], 0
    for v in values:
        peak = max(peak, v)
        worst = min(worst, v - peak)
    return worst


def first_year(days, adjusted, paid, dividends, marks, settings):
    """Added after the first run: opens the account at every expiry with a full year after it. Per start: the largest planned loss, as
    fund/monitor.py counts it (30% of the average price paid), and the lowest value of the account."""
    out = []
    for start in marks:
        i = days.index(start)
        if i + 252 >= len(days):
            break
        cut = lambda table: {t: c[:i + 253] for t, c in table.items()}
        account = run(basket, days[:i + 253], cut(adjusted), BASKET, start=start, paid=cut(paid), dividends=cut(dividends), **settings)
        planned = max(sum(LOSS_ON_A_SHARE * n * price for n, price in average_paid([t for t in account["trades"] if t["date"] <= day]).values())
                      for day in {t["date"] for t in account["trades"]})
        out.append((start, planned, min(v for _, v in account["values"])))
    return out


def top_ups(days, paid, dividends, marks, start, end, rule):
    """Added after the first run, to show what the monthly buying does in a slump. Whole shares, 12,500 NOK a position, same cost and days as the
    account. rule: "always" (a full reset, the first rule), "limit" (skip a purchase that takes the planned loss of all positions over the owner's limit)
    or "never" (no more of a share below its average price paid, as the owner chose). Returns (last profit, lowest profit, its day)."""
    held, spent, cash, low, last = {}, {}, 0, (0, None), {}  # spent: average price paid x shares held
    due, first = {m for m in marks if start <= m <= end}, True
    for i, day in enumerate(days):
        if not start <= day <= end:
            continue
        cash += sum(held.get(t, 0) * dividends[t][i] for t in paid)
        last.update({t: p[i] for t, p in paid.items() if p[i]})
        if i and days[i - 1] in due:
            wanted = {t: int(SETTINGS["amount"] // paid[t][i - 1]) - held.get(t, 0) for t in paid if paid[t][i] and paid[t][i - 1]}
            for t, n in sorted(wanted.items(), key=lambda x: (x[1] > 0, x[0])):  # sales first
                price, h = paid[t][i], held.get(t, 0)
                if n > 0 and not first:
                    if rule == "never" and h and paid[t][i - 1] * h < spent[t]:  # decided the day before
                        continue
                    if rule == "limit" and LOSS_ON_A_SHARE * (sum(spent.values()) + n * price) > LIMITS["all positions"]:
                        continue
                spent[t] = spent.get(t, 0) + n * price if n > 0 else spent.get(t, 0) * (h + n) / h if h else 0
                held[t] = h + n
                cash -= n * price + abs(n) * price * SETTINGS["cost"]
            first = False
        profit = cash + sum(n * last[t] for t, n in held.items())
        low = min(low, (profit, day), key=lambda x: x[0])
    return profit, *low


def describe(name, account, marks):
    value = dict(account["values"])
    daily = [v for d, v in account["values"] if d >= marks[0]]
    months = [value[b] - value[a] for a, b in zip(marks, marks[1:])]
    year = changes(daily, 252)
    cut = quantiles(year, n=20)
    tail = sorted(months)[:max(1, round(len(months) * 0.025))]
    years = len(daily) / 252
    print(f"\n{name}: {len(months)} months between expiries, {marks[0]} to {marks[-1]}")
    print(f"  a year {12 * fmean(months):,.0f} NOK, swings {12 ** .5 * stdev(months):,.0f}, per unit of risk {12 ** .5 * fmean(months) / stdev(months):.2f}")
    print(f"  without the best three months {12 * fmean(sorted(months)[:-3]):,.0f} a year")
    half = len(months) // 2
    print(f"  first half {12 * fmean(months[:half]):,.0f} a year, second half {12 * fmean(months[half:]):,.0f}")
    print(f"  one year, overlapping: 5% {cut[0]:,.0f}, middle {median(year):,.0f}, 95% {cut[-1]:,.0f}, {sum(y < 0 for y in year) / len(year):.0%} lost money, worst {min(year):,.0f}")
    print(f"  worst month {min(months):,.0f} ({marks[months.index(min(months)) + 1]}), average of the worst {len(tail)}: {fmean(tail):,.0f}")
    print(f"  deepest fall {deepest_fall(daily):,.0f}")
    print(f"  costs {sum(t['cost'] for t in account['trades']) / years:,.0f} a year, traded {sum(abs(t['shares']) * t['price'] for t in account['trades']) / years:,.0f} a year")
    return months


def with_vix(prices, start="2016-12-01"):
    """Added on 23 December 2026 at the owner's question. How shares move with the VIX in the same week (five trading days), in dollars.
    It describes the past. It is no signal, because both moves are known at the same time."""
    rows = {t: {r[0]: r for r in prices[t]} for t in ["SPY", "^VIX", *(t for m in BASKET.values() for t in m)]}
    days = [r[0] for r in prices["SPY"] if r[0] >= start and r[0] in rows["^VIX"]][::5]
    weeks = list(zip(days, days[1:]))
    vix = [rows["^VIX"][b][1] - rows["^VIX"][a][1] for a, b in weeks]
    print(f"\nWith the VIX, {len(weeks)} weeks to {days[-1]}. In {sum(v > 5 for v in vix)} of them it rose more than 5 points")
    for name, members in {"basket": [t for m in BASKET.values() for t in m], **BASKET, "S&P 500": ["SPY"]}.items():
        moves = [fmean(rows[t][b][2] / rows[t][a][2] - 1 for t in members if a in rows[t] and b in rows[t]) for a, b in weeks]
        jumps = [m for m, v in zip(moves, vix) if v > 5]
        print(f"  {name}: correlation {correlation(moves, vix):.2f}, average {fmean(jumps):.1%} when the VIX jumped, fell in {sum(m < 0 for m in jumps)}")


def around_hormuz(prices, before="2026-02-27", start="2016-12-01"):
    """Added on 28 December 2026 for scenarios K and L. Equal weights, in dollars, without dividends. Per half of the basket: its worst and best
    month between two expiries, and the fall that would bring it back to its price before ships stopped using the strait (1 March 2026).
    Added the same day after review: both halves and the S&P 500 in the months behind K and L, and in the partial reopening of June 2026."""
    days = [r[0] for r in prices["SPY"] if r[0] >= start]
    trading = {date.fromisoformat(d) for d in days}
    marks = [d for d in days if is_expiry(date.fromisoformat(d), trading.__contains__)]
    print(f"\nEach half between two expiries, {len(marks) - 1} months, {marks[0]} to {marks[-1]}")
    for name, members in BASKET.items():
        close = {t: {r[0]: r[1] for r in prices[t]} for t in members}
        months = [(fmean(close[t][b] / close[t][a] - 1 for t in members), b) for a, b in zip(marks, marks[1:])]
        newest = min(max(c) for c in close.values())
        back = fmean(close[t][before] / close[t][newest] - 1 for t in members)
        print(f"  {name}: worst {min(months)[0]:.1%} (to {min(months)[1]}), best {max(months)[0]:.1%} (to {max(months)[1]}), from {newest} back to {before} {back:.1%}")
    row = {t: {r[0]: r for r in prices[t]} for t in ["SPY", *(t for m in BASKET.values() for t in m)]}
    for label, column, a, b in (("Month of K", 1, "2020-01-17", "2020-02-21"), ("Month of L", 1, "2020-03-20", "2020-04-17"),
                                *(("June 2026, with dividends", 2, "2026-06-16", b) for b in ("2026-06-24", "2026-06-26", "2026-07-08"))):
        moves = {name: fmean(row[t][b][column] / row[t][a][column] - 1 for t in m) for name, m in {**BASKET, "S&P 500": ["SPY"]}.items()}
        print(f"  {label}, {a} to {b}: " + ", ".join(f"{name} {move:.1%}" for name, move in moves.items()))


def main():
    _, (days, adjusted, paid, dividends, _) = load()
    prices = json.loads((RAW / "prices.json").read_text())
    _, spy_adjusted, spy_paid, spy_dividends, _ = in_kroner(prices, ["SPY"], date.today().isoformat())
    trading = set(days)
    marks = [d for d in days if d >= PAST and is_expiry(d, trading.__contains__)]  # bought the day after the first one
    print(f"Yahoo Finance prices up to {days[-1]}")
    own = run(basket, days, adjusted, BASKET, start=PAST, paid=paid, dividends=dividends, **RESET)
    spy = run(basket, days, spy_adjusted, {"index": ["SPY"]}, start=PAST, paid=spy_paid, dividends=spy_dividends, **{**RESET, "amount": 100_000})
    a, b = describe("Basket", own, marks), describe("S&P 500", spy, marks)
    dear = run(basket, days, adjusted, BASKET, start=PAST, paid=paid, dividends=dividends, **{**RESET, "cost": 2 * SETTINGS["cost"]})
    describe("Basket at twice the cost", dear, marks)
    chosen = run(basket, days, adjusted, BASKET, start=PAST, paid=paid, dividends=dividends, **SETTINGS)
    describe("Basket as the owner chose, no buying after a fall", chosen, marks)
    print(f"\nIn the basket's five worst months ({', '.join(f'{x:,.0f}' for x in sorted(a)[:5])}) the S&P made {', '.join(f'{y:,.0f}' for _, y in sorted(zip(a, b))[:5])}")
    full = lambda d: (marks[0].year, marks[0].month) < (d.year, d.month) < (days[-1].year, days[-1].month)
    daily = lambda account: [(d, new - old) for (_, old), (d, new) in zip(account["values"], account["values"][1:]) if full(d)]
    months, ours, theirs = [(d.year, d.month) for d, _ in daily(own)], [x for _, x in daily(own)], [x for _, x in daily(spy)]
    print(f"t of the monthly difference per unit of risk: {t_value(ours, theirs, months):.2f} ({len(set(months))} months)")
    at, falls, day_falls = {d: i for i, d in enumerate(days)}, [], []
    for t, p in paid.items():
        falls += [(p[at[y]] / p[at[x]] - 1, t, y.isoformat()) for x, y in zip(marks, marks[1:]) if p[at[x]] and p[at[y]]]
        day_falls += [(y / x - 1, t, d.isoformat()) for x, y, d in zip(p, p[1:], days[1:]) if x and y and d >= marks[0]]
    print(f"\nOne share between two expiries, kroner, without dividends: {sum(f[0] < -.3 for f in falls)} of {len(falls)} fell over 30%. Worst {min(falls)}. Worst day {min(day_falls)}")
    for name, settings in (("Full reset", RESET), ("No buying after a fall", SETTINGS)):
        starts = first_year(days, adjusted, paid, dividends, marks, settings)
        over = [s for s in starts if s[1] > LIMITS["all positions"]]
        print(f"\n{name}, opened at each of {len(starts)} expiries, first year: planned loss over {LIMITS['all positions']:,} in {len(over)}, highest {max(s[1] for s in starts):,.0f} ({max(starts, key=lambda s: s[1])[0]})")
        print(f"  lowest account {min(s[2] for s in starts):,.0f} ({min(starts, key=lambda s: s[2])[0]}), at or below {LIMITS['stop and review']:,} in {sum(s[2] <= LIMITS['stop and review'] for s in starts)}")
    early = [d for d in days if d < date(2017, 1, 1) and is_expiry(d, trading.__contains__)]
    seven = {t: p for t, p in paid.items() if t != "INSW"}  # INSW listed in November 2016
    print("\nBuying back to 12,500 NOK each month: profit at the end, lowest point and its day")
    for rule in ("always", "limit", "never"):
        slump = top_ups(days, seven, dividends, early, early[0], date(2016, 12, 16), rule)
        ten = top_ups(days, paid, dividends, marks, marks[0], marks[-1], rule)
        print(f"  {rule}: January 2015 to December 2016, seven shares {slump[0]:,.0f}, {slump[1]:,.0f} on {slump[2]}. Ten years, eight shares {ten[0]:,.0f}, {ten[1]:,.0f}")
    with_vix(prices)
    around_hormuz(prices)


if __name__ == "__main__":
    main()
