"""Brings the paper account up to date and checks it. Run: node scripts/download.js, then python3 -m scripts.paper

The record is data/raw/paper-record.json, which git ignores because it holds prices. Keep a copy somewhere safe.
Run it after the close on each expiry day and before the next close, so that every decision is saved before its outcome is known.
"""
import json
from datetime import date, timedelta
from pathlib import Path

from fund.monitor import broken_limits, compare, late, share_of_past_below
from fund.paper import run
from fund.signals import SIGNALS
from fund.universe import BASKET

RAW = Path(__file__).parent.parent / "data" / "raw"
RECORD = RAW / "paper-record.json"
SIGNAL = "basket"
START = date(2027, 1, 15)  # the first expiry the account decides on
PAST = date(2016, 12, 1)  # all eight basket shares trade from November 2016
SETTINGS = dict(cash=250_000, amount=12_500, cost=0.003)  # NOK. The cost is an assumed share of the value traded: fees, bid/ask gap and currency
UNUSUAL = 0.025  # look into a result that is worse than all but this share of past periods


def in_kroner(prices, tickers, today):
    """prices: {ticker: [[date, close, adjusted close], ...]}. Returns the finished trading days, adjusted closes in dollars for the
    signal, and closes and dividends in kroner. Yahoo's closes are already adjusted for splits, so a dividend is what the two columns disagree on."""
    days = [row[0] for row in prices["SPY"] if row[0] < today]
    rates, rate, known = [], None, {row[0]: row[1] for row in prices["NOK=X"]}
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
    return [date.fromisoformat(d) for d in days], adjusted, paid, dividends


def update(record, days, adjusted, paid, dividends, *, start=START, past_start=PAST):
    """Returns (record, lines to show, whether something needs a person)."""
    replay = lambda first, n: run(SIGNALS[SIGNAL], days[:n], {t: c[:n] for t, c in adjusted.items()}, BASKET, start=first,
                                 paid={t: c[:n] for t, c in paid.items()}, dividends=dividends, **SETTINGS)
    account, newest = replay(start, len(days)), days[-1].isoformat()
    lines = [f"Paper account, signal {SIGNAL}. Yahoo Finance prices up to {newest}, assumed cost {SETTINGS['cost']:.1%} of each trade."]
    problems, additions = compare(record, account, newest)
    if not problems:
        lines += [f"DECIDED on {d['date']}: {d['orders']}" for d in additions["decisions"]]
        lines += [f"TRADED on {t['date']}: {t['shares']:+} {t['ticker']} at {t['price']:,.2f} NOK" for t in additions["trades"]]
        lines += [f"LATE: the decision of {d} was saved after its trades" for d in late(additions)]
        record = {"through": newest, "decisions": record["decisions"] + additions["decisions"], "trades": record["trades"] + additions["trades"],
                  "late": record["late"] + late(additions)}
    if not account["values"]:
        return record, lines + [f"Nothing to do before {start}."] + [f"PROBLEM: {p}" for p in problems], bool(problems)
    last = {t: next((p for p in reversed(c) if p), None) for t, c in paid.items()}
    problems += broken_limits(account, last)
    value, n = account["values"][-1][1], len(account["values"]) - 1
    change = value / SETTINGS["cash"] - 1
    lines.append(f"Worth {value:,.0f} NOK, {change:+.1%} after {n} trading days. {len(account['trades'])} trades. Waiting: {account['pending'] or 'nothing'}.")
    past = [v for _, v in replay(past_start, days.index(account["values"][0][0]))["values"]]
    below = share_of_past_below(change, n, past) if n else None
    if below is not None:
        lines.append(f"{below:.0%} of past periods of this length did worse (since {past_start}, overlapping, and on companies that still exist).")
        if below < UNUSUAL:
            problems.append("the result is unusually poor for this rule, so look for an error or a change in the market")
    return record, lines + [f"PROBLEM: {p}" for p in problems], bool(problems)


def main():
    prices = json.loads((RAW / "prices.json").read_text())
    record = json.loads(RECORD.read_text()) if RECORD.exists() else {"through": None, "decisions": [], "trades": [], "late": []}
    today = date.today()
    data = in_kroner(prices, [t for members in BASKET.values() for t in members], today.isoformat())
    record, lines, needs_a_person = update(record, *data)
    if data[0][-1] < today - timedelta(5):
        lines, needs_a_person = lines + ["PROBLEM: the newest price is more than five days old"], True
    RECORD.write_text(json.dumps(record, indent=1))
    print("\n".join(lines))
    if needs_a_person:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
