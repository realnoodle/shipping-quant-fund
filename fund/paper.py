"""The paper account. It decides on expiry day after the close and trades at the next close, so no decision earns from its own day."""
from fund.expiry import is_expiry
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


def run(signal, days, closes, groups, *, cash, amount, cost, start):
    """Replays a signal from `start`. days: sorted trading dates. closes: as in signals.py, one entry per day.
    Returns the account: cash, holdings, every trade, and its value at each close (a missing price keeps the last one)."""
    account = {"cash": cash, "holdings": {}, "trades": [], "values": []}
    trading, pending, last = set(days), {}, {}
    # After the newest price, assume that every weekday is open. An unknown holiday could then hide that month's expiry.
    is_open = lambda d: d in trading or (d > days[-1] and d.weekday() < 5)
    for i, day in enumerate(days):
        prices = {t: c[i] for t, c in closes.items() if c[i]}
        last.update(prices)
        pending = fill(account, pending, prices, day, cost)
        if day < start:
            continue
        account["values"].append((day, account["cash"] + sum(n * last[t] for t, n in account["holdings"].items())))
        if is_expiry(day, is_open):
            known = {t: c[: i + 1] for t, c in closes.items()}
            pending = orders(signal(known, groups), prices, account["holdings"], amount)
    account["pending"] = pending
    return account
