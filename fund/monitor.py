"""Checks on the running paper account. They only report: nothing here changes a trade or a limit."""

LOSS_ON_A_SHARE = 0.30  # the owner counts a 30% fall as the planned loss
LIMITS = {"position": 7_500, "all positions": 37_500, "stop and review": 187_500}  # NOK, set by the owner


def in_force(record, kind):
    """The saved decisions or trades, with the newest correction in place of the lines it replaces."""
    if not record["corrections"]:
        return record[kind]
    newest = record["corrections"][-1]
    return newest[kind] + record[kind][newest["replaces"][kind]:]


def correct(record, account, day, reason):
    """Accepts the replay's version of everything up to the record's last day. The old lines stay; the correction stands beside them."""
    kinds = ("decisions", "trades")
    correction = {"date": day, "reason": reason, "replaces": {k: len(record[k]) for k in kinds},
                  **{k: [x for x in account[k] if x["date"] <= record["through"]] for k in kinds}}
    return {**record, "corrections": record["corrections"] + [correction]}


def compare(record, account, newest):
    """Compares what was saved with a fresh replay of the same rule. record: {"through", "decisions", "trades", "corrections"}.
    Returns (problems, additions). Saved entries are never changed, and nothing is added while there is a problem."""
    problems, additions = [], {}
    if record["through"] and newest < record["through"]:
        problems.append(f"the newest price is from {newest}, but the record already runs to {record['through']}")
    for kind in ("decisions", "trades"):
        saved, replayed = in_force(record, kind), account[kind]
        for i, old in enumerate(saved):
            if i >= len(replayed) or not same(old, replayed[i]):
                problems.append(f"{kind[:-1]} {i + 1}, saved on {old['date']}, comes out differently now")
                break
        additions[kind] = replayed[len(saved):]
        problems += [f"a {kind[:-1]} dated {new['date']} is missing from the record" for new in additions[kind] if record["through"] and new["date"] <= record["through"]]
    return problems, {} if problems else additions


def same(old, new):
    """Prices may differ by 0.1%, because sources correct them. Dates, companies and share counts may not."""
    close = lambda a, b: abs(a - b) <= 0.001 * abs(a)
    return old.keys() == new.keys() and all(close(old[k], new[k]) if k in ("price", "cost") else old[k] == new[k] for k in old)


def late(additions):
    """Decisions that were first saved after their trades were done. They count as replayed, not as made in advance."""
    done = [t["date"] for t in additions["trades"]]
    return [d["date"] for d in additions["decisions"] if any(day > d["date"] for day in done)]


def broken_limits(account, prices):
    """prices: {ticker: latest price}. The planned loss of a share is 30% of the average price paid, times the shares held."""
    out, planned = [], 0
    for ticker, (shares, paid) in average_paid(account["trades"]).items():
        loss = LOSS_ON_A_SHARE * paid * shares
        planned += loss
        if loss > LIMITS["position"]:
            out.append(f"{ticker}: planned loss {loss:,.0f} NOK, over {LIMITS['position']:,}")
        if prices[ticker] < (1 - LOSS_ON_A_SHARE) * paid:
            out.append(f"{ticker}: {1 - prices[ticker] / paid:.0%} below the average price paid, more than the planned {LOSS_ON_A_SHARE:.0%}")
    if planned > LIMITS["all positions"]:
        out.append(f"all positions: planned loss {planned:,.0f} NOK, over {LIMITS['all positions']:,}")
    if account.get("stopped"):  # stays until a person has reviewed it, also when the account has recovered
        out.append(f"stopped on {account['stopped']}, waiting for a review: the account is worth {account['values'][-1][1]:,.0f} NOK, and nothing more is bought")
    elif account["values"] and account["values"][-1][1] <= LIMITS["stop and review"]:
        out.append(f"the account is worth {account['values'][-1][1]:,.0f} NOK: stop and review")
    return out


def average_paid(trades):
    """{ticker: (shares held, average price paid)}. A sale leaves the average as it is."""
    out = {}
    for t in trades:
        shares, paid = out.get(t["ticker"], (0, 0))
        held = shares + t["shares"]
        if t["shares"] > 0:
            paid = (shares * paid + t["shares"] * t["price"]) / held
        out[t["ticker"]] = (held, paid)
    return {t: v for t, v in out.items() if v[0]}


def share_of_past_below(change, days, past):
    """Which share of all past periods of `days` trading days did worse than `change`. Both in kroner, not per cent: positions
    keep the same size while the account grows, so percentages of a grown account would look too calm. past: daily account values.
    The periods overlap, so this shows what is unusual. It is not a significance test. None when the past is too short."""
    changes = [b - a for a, b in zip(past, past[days:])]
    return sum(c < change for c in changes) / len(changes) if changes else None
