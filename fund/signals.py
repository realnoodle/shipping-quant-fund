"""Signals. Each takes closes and groups, and returns {ticker: share of a full position wanted}, from 0 (none) to 1 (full).

closes: {ticker: [close, ...]}, one entry per trading day, oldest first, None when missing, adjusted for dividends and
splits. The last entry is the day of the decision; the caller passes nothing later. groups: {segment: [ticker, ...]}.
"""
TREND_DAYS = 210


def basket(closes, groups):
    """Always hold everything. It claims no edge: it is what the other signals must beat."""
    return {t: 1 for members in groups.values() for t in members}


def trend(closes, groups):
    """Hold a segment while its equal-weight index is above its own average of the last 210 trading days."""
    out = {}
    for members in groups.values():
        index = equal_weight_index([closes[t] for t in members], TREND_DAYS)
        up = len(index) == TREND_DAYS and index[-1] > sum(index) / TREND_DAYS
        out.update({t: int(up) for t in members})
    return out


def equal_weight_index(series, days):
    """The last `days` values of an index that averages the members' daily returns, starting at 1. Missing members are left out."""
    recent = [s[-days:] for s in series]
    index = [1.0] if recent[0] else []
    for i in range(1, len(recent[0])):
        returns = [s[i] / s[i - 1] - 1 for s in recent if s[i] and s[i - 1]]
        index.append(index[-1] * (1 + (sum(returns) / len(returns) if returns else 0)))
    return index


SIGNALS = {"basket": basket, "trend": trend}
