"""Replays the signals on the downloaded prices. Run: node scripts/download.js, then python3 -m scripts.replay

Dollars, on adjusted closes. A replay checks the code. It is no new evidence for a rule that was already tested on these prices.
"""
import json
from datetime import date
from pathlib import Path

from fund.paper import run
from fund.signals import SIGNALS
from fund.universe import BASKET

RAW = Path(__file__).parent.parent / "data" / "raw" / "prices.json"
CASH, AMOUNT = 25_000, 1_250  # 250,000 and 12,500 NOK at an assumed 10 NOK to the dollar
COST = 0.003  # assumed share of the value traded, for fees and the bid/ask gap
START = date(2016, 12, 1)  # all eight basket shares trade from November 2016


def table(prices, tickers):
    """prices: {ticker: [[date, close, adjusted close], ...]}. Returns the days on which SPY traded, and closes as in fund/signals.py."""
    days = [row[0] for row in prices["SPY"]]
    adjusted = {t: {row[0]: row[2] for row in prices[t]} for t in tickers}
    return [date.fromisoformat(d) for d in days], {t: [adjusted[t].get(d) for d in days] for t in tickers}


def main():
    tickers = [t for members in BASKET.values() for t in members]
    days, closes = table(json.loads(RAW.read_text()), tickers)
    print(f"Yahoo Finance, {START} to {days[-1]}. Cost {COST:.1%} of each trade.")
    for name, signal in SIGNALS.items():
        account = run(signal, days, closes, BASKET, cash=CASH, amount=AMOUNT, cost=COST, start=START)
        costs = sum(t["cost"] for t in account["trades"])
        print(f"{name}: ${CASH:,} became ${account['values'][-1][1]:,.0f}, {len(account['trades'])} trades, costs ${costs:,.0f}, waiting {account['pending']}")


if __name__ == "__main__":
    main()
