"""The paper account. It decides on expiry day after the close and trades at the next close, so no decision earns from its own day."""
from fund.expiry import HOLIDAYS, is_expiry
from fund.monitor import average_paid
from fund.portfolio import orders


def fill(account, pending, prices, day, cost):
    """Trades what has a price today and returns the rest. cost is a share of the value traded, for fees and the bid/ask gap."""
    left = {}
    for ticker, shares in pending.items():
        price = prices.get(ticker)
        if not price:
            left[ticker] = shares
            continue
        fee = abs(shares) * price * cost
        account["cash"] -= shares * price + fee
        account["holdings"][ticker] = account["holdings"].get(ticker, 0) + shares
        account["trades"].append({"date": day.isoformat(), "ticker": ticker, "shares": shares, "price": price, "cost": fee})
    return left


def run(signal, days, closes, groups, *, cash, amount, cost, start, paid=None, dividends=None, decide=None, top_up=True):
    """Replays a signal from `start`. days: sorted trading dates. closes: as in signals.py, one entry per day.
    paid: the prices traded at, when they differ from the adjusted closes that the signal reads. dividends: {ticker: [per share, ...]}
    on ex-dividend days, before tax, paid that day on what was held the day before. Use it only together with unadjusted `paid`.
    decide: the dates on which it decides, instead of the monthly expiries.
    top_up: False buys no more of a share that is below its average price paid. The tests of ideas keep True, a full reset every month.
    Returns the account: cash, holdings, every decision and trade, and its value at each close (a missing price keeps the last one)."""
    paid = paid or closes
    account = {"cash": cash, "holdings": {}, "decisions": [], "trades": [], "values": []}
    trading, pending, last = set(days), {}, {}
    # After the newest price, assume that every weekday is open except the listed holidays.
    is_open = lambda d: d in trading or (d > days[-1] and d.weekday() < 5 and d not in HOLIDAYS)
    for i, day in enumerate(days):
        prices = {t: c[i] for t, c in paid.items() if c[i]}
        last.update(prices)
        for ticker, per_share in (dividends or {}).items():
            account["cash"] += account["holdings"].get(ticker, 0) * per_share[i]
        pending = fill(account, pending, prices, day, cost)
        if day < start:
            continue
        account["values"].append((day, account["cash"] + sum(n * last[t] for t, n in account["holdings"].items())))
        if day in decide if decide is not None else is_expiry(day, is_open):
            known = {t: c[: i + 1] for t, c in closes.items()}
            bought_at = None if top_up else {t: price for t, (_, price) in average_paid(account["trades"]).items()}
            pending = orders(signal(known, groups), prices, account["holdings"], amount, bought_at)
            account["decisions"].append({"date": day.isoformat(), "orders": pending})
    account["pending"] = pending
    return account
