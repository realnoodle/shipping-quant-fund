"""Brings the paper account up to date and checks it. Run: node scripts/download.js, then python3 -m scripts.paper

The record is data/raw/paper-record.json, which git ignores because it holds prices. Keep a copy somewhere safe.
Run it on each trading day after New York opens and before it closes. Yahoo Finance can lack the last close until then, and a decision
must be saved before the next close, when it is traded. To accept a correction, see `accept`.
"""
import json
from datetime import date, timedelta
from pathlib import Path

from fund.expiry import missing_days
from fund.monitor import LIMITS, broken_limits, compare, correct, in_force, late, share_of_past_below
from fund.paper import run
from fund.signals import SIGNALS
from fund.universe import BASKET

RAW = Path(__file__).parent.parent / "data" / "raw"
RECORD = RAW / "paper-record.json"
SIGNAL = "basket"
START = date(2027, 1, 15)  # the first expiry the account decides on
PAST = date(2016, 12, 1)  # all eight basket shares trade from November 2016
SETTINGS = dict(cash=250_000, amount=12_500, cost=0.003, top_up=False, stop_buying_at=LIMITS["stop and review"])  # NOK. No more is bought of a fallen share: the owner's choice, 23 December 2026. Nothing is bought after the stop: our reading of the owner's answer that day. The cost is an assumed share of the value traded: fees, bid/ask gap and currency
JUMP = 0.05  # a krone rate this far from the last good one is wrong until the next day agrees. The largest real move was 4.2% in one trading day (April 2025)
EMPTY = {"through": None, "decisions": [], "trades": [], "late": [], "corrections": []}
UNUSUAL = 0.025  # look into a result that is worse than all but this share of past periods


def usable_rates(days, known):
    """{day: rate}, without the rates that cannot be believed: more than JUMP from the last good one, and not within JUMP of the next.
    On the newest day there is no next rate yet, so a jump is held back. Yahoo had 7.74 on 20 March 2020, between 10.78 and 11.76."""
    far = lambda a, b: abs(b / a - 1) > JUMP
    dated, good, last = [(d, known[d]) for d in days if known.get(d)], {}, None
    for i, (day, rate) in enumerate(dated):
        following = dated[i + 1][1] if i + 1 < len(dated) else None
        if last and far(last, rate) and (following is None or far(rate, following)):
            continue
        good[day] = last = rate
    return good


def in_kroner(prices, tickers, today):
    """prices: {ticker: [[date, close, adjusted close], ...]}. Returns the finished trading days, adjusted closes in dollars for the
    signal, closes and dividends in kroner, and the days without a usable krone rate, which use the rate before. Yahoo's closes are already adjusted for splits, so a dividend is what the two columns disagree on."""
    days = [row[0] for row in prices["SPY"] if row[0] < today]
    rates, rate, known = [], None, usable_rates(days, {row[0]: row[1] for row in prices["NOK=X"]})
    for d in days:
        rate = known.get(d, rate)
        rates.append(rate)
    adjusted, paid, dividends = {}, {}, {}
    for t in tickers:
        rows, before = {row[0]: row for row in prices[t]}, None
        adjusted[t], paid[t], dividends[t] = [], [], []
        for d, nok in zip(days, rates):
            row, dividend = rows.get(d), 0
            if row and before:
                dividend = before[1] - before[2] * row[1] / row[2]
                dividend = dividend if dividend > 0.001 * before[1] else 0  # smaller differences are rounding
            adjusted[t].append(row[2] if row else None)
            paid[t].append(row[1] * nok if row and nok else None)
            dividends[t].append(dividend * nok if dividend and nok else 0)
            before = row or before
    return [date.fromisoformat(d) for d in days], adjusted, paid, dividends, [date.fromisoformat(d) for d in days if d not in known]


def incomplete(days, paid, no_rate, today, start):
    """What is missing from the prices. A gap on the newest day can be filled in later and would change what was saved, so nothing is saved then."""
    out = [f"no New York prices for {d}. Download again later, or if the exchange was closed, add the day to HOLIDAYS in fund/expiry.py"
           for d in missing_days(days, min(start, today - timedelta(10)), today)]
    out += [f"no price for {t} on {days[-1]}" for t, c in paid.items() if not c[-1]]
    return out + ([f"no usable krone rate for {days[-1]}: missing, or more than {JUMP:.0%} from the last good one"] if days[-1] in no_rate else [])


def replay(days, adjusted, paid, dividends, start):
    n = len(days)
    return run(SIGNALS[SIGNAL], days, {t: c[:n] for t, c in adjusted.items()}, BASKET, start=start,
               paid={t: c[:n] for t, c in paid.items()}, dividends=dividends, **SETTINGS)


def update(record, days, adjusted, paid, dividends, no_rate, *, today, start=START, past_start=PAST):
    """Returns (record, lines to show, whether something needs a person)."""
    account, newest = replay(days, adjusted, paid, dividends, start), days[-1].isoformat()
    lines = [f"Paper account, signal {SIGNAL}. Yahoo Finance prices up to {newest}, assumed cost {SETTINGS['cost']:.1%} of each trade."]
    gaps = incomplete(days, paid, no_rate, today, start)
    differences, additions = compare(record, account, newest)
    problems = [f"{g}. Nothing was saved" for g in gaps] + differences
    if not problems:
        lines += [f"DECIDED on {d['date']}: {d['orders']}" for d in additions["decisions"]]
        lines += [f"TRADED on {t['date']}: {t['shares']:+} {t['ticker']} at {t['price']:,.2f} NOK" for t in additions["trades"]]
        lines += [f"LATE: the decision of {d} was saved after its trades" for d in late(additions)]
        record = {**record, "through": newest, "decisions": record["decisions"] + additions["decisions"], "trades": record["trades"] + additions["trades"],
                  "late": record["late"] + late(additions)}
    if not account["values"]:
        return record, lines + [f"Nothing to do before {start}."] + [f"PROBLEM: {p}" for p in problems], bool(problems)
    last = {t: next((p for p in reversed(c) if p), None) for t, c in paid.items()}
    problems += broken_limits(account, last)
    value, n = account["values"][-1][1], len(account["values"]) - 1
    change = value - SETTINGS["cash"]
    lines.append(f"Worth {value:,.0f} NOK, {change:+,.0f} after {n} trading days. {len(account['trades'])} trades. Waiting: {account['pending'] or 'nothing'}.")
    past = [v for _, v in replay(days[:days.index(account["values"][0][0])], adjusted, paid, dividends, past_start)["values"]]
    below = share_of_past_below(change, n, past) if n else None
    if below is not None:
        lines.append(f"{below:.0%} of past periods of this length did worse (since {past_start}, overlapping, and on companies that still exist).")
        if below < UNUSUAL:
            problems.append("the result is unusually poor for this rule, so look for an error or a change in the market")
    return record, lines + [f"PROBLEM: {p}" for p in problems], bool(problems)


def accepted(record, days, adjusted, paid, dividends, no_rate, *, today, reason, start=START):
    """The record with a correction added. Refuses when there is no reason, nothing to correct, or a gap in the prices."""
    account, newest = replay(days, adjusted, paid, dividends, start), days[-1].isoformat()
    if not reason.strip():
        raise ValueError("Give the reason, such as the date and size of a share split.")
    if incomplete(days, paid, no_rate, today, start) or not record["through"] or newest < record["through"]:
        raise ValueError("The prices are incomplete or older than the record. Download again first.")
    if not compare(record, account, newest)[0]:
        raise ValueError("The record and the replay agree, so there is nothing to correct.")
    return correct(record, account, today.isoformat(), reason)


def load():
    prices = json.loads((RAW / "prices.json").read_text())
    record = json.loads(RECORD.read_text()) if RECORD.exists() else EMPTY
    return record, in_kroner(prices, [t for members in BASKET.values() for t in members], date.today().isoformat())


def accept(reason):
    """For a person who has found out why the past changed. Run: python3 -c "from scripts.paper import accept; accept('the reason')" """
    record, data = load()
    new = accepted(record, *data, today=date.today(), reason=reason)
    for kind in ("decisions", "trades"):
        before, after = in_force(record, kind), in_force(new, kind)
        print("\n".join([f"WAS {x}" for x in before if x not in after] + [f"NOW {x}" for x in after if x not in before]))
    RECORD.write_text(json.dumps(new, indent=1))


def main():
    record, data = load()
    record, lines, needs_a_person = update(record, *data, today=date.today())
    RECORD.write_text(json.dumps(record, indent=1))
    print("\n".join(lines))
    if needs_a_person:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
