"""From a signal to orders. Money is in the currency of the prices."""
from math import floor


def orders(signal, prices, holdings, amount, average_paid=None):
    """{ticker: shares to buy (+) or sell (-)}, whole shares. A full position is `amount` at today's price.
    A ticker without a price today is left as it is. average_paid: {ticker: average price paid}. When given, no more is bought of a
    share that is held and now costs less than that. Sales go on as before."""
    out = {}
    for ticker, weight in signal.items():
        if prices.get(ticker):
            change = floor(weight * amount / prices[ticker]) - holdings.get(ticker, 0)
            fallen = average_paid is not None and holdings.get(ticker, 0) > 0 and prices[ticker] < average_paid[ticker]
            if change and not (change > 0 and fallen):
                out[ticker] = change
    return out
