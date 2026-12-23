"""Runs the calendar luck check on the trend rule. Run: node scripts/download.js, then python3 -m scripts.calendar_luck

Background only: the trend rule did not pass its own test, and this check cannot make a rule pass.
"""
import json
from statistics import median

from fund.calendar_luck import MARK, calendar_luck
from fund.signals import basket, trend
from fund.universe import BASKET
from scripts.replay import AMOUNT, CASH, COST, RAW, START, table


def main():
    days, closes = table(json.loads(RAW.read_text()), [t for members in BASKET.values() for t in members])
    out = calendar_luck(trend, basket, days, closes, BASKET, start=START, cash=CASH, amount=AMOUNT, cost=COST)
    ts = sorted(out["versions"].values())
    print(f"Yahoo Finance, up to {days[-1]}. {out['months']} months, {len(ts)} versions, cost {COST:.1%} of each trade.")
    print(f"Average version: t = {out['t']:.2f}, mark {MARK}. {'Holds' if out['t'] >= MARK else 'Does not hold'}.")
    print(f"Single versions: lowest {ts[0]:.2f}, middle {median(ts):.2f}, highest {ts[-1]:.2f}, {sum(t < 0 for t in ts)} negative. On the expiry itself: {out['versions'][0]:.2f}.")


if __name__ == "__main__":
    main()
