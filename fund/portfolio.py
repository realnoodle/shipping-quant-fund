"""From a signal to orders. Money is in the currency of the prices."""
from math import floor


def orders(signal, prices, holdings, amount):
    """{ticker: shares to buy (+) or sell (-)}, whole shares. A full position is `amount` at today's price.
    A ticker without a price today is left as it is."""
    out = {}
    for ticker, weight in signal.items():
        if prices.get(ticker):
            change = floor(weight * amount / prices[ticker]) - holdings.get(ticker, 0)
            if change:
                out[ticker] = change
    return out
