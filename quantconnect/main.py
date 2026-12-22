"""Runs one of the fund's signals on QuantConnect, in a backtest only. The signal and the sizing come from fund/, unchanged.

To use it: make a Python project there, add a folder called fund with the files from fund/, and paste this into main.py.
"""
from AlgorithmImports import *
from datetime import datetime
from fund.expiry import is_expiry
from fund.portfolio import orders
from fund.signals import SIGNALS, TREND_DAYS
from fund.universe import BASKET

SIGNAL = "basket"  # or "trend"
GROUPS = BASKET
CASH, AMOUNT = 25_000, 1_250  # dollars: 250,000 and 12,500 NOK at an assumed 10 NOK to the dollar
COST = 0.003  # assumed share of the value traded, for fees and the bid/ask gap


class ShippingFund(QCAlgorithm):
    def initialize(self):
        if self.live_mode:
            raise RuntimeError("Backtests only. The fund places no real orders.")
        self.set_start_date(2016, 12, 1)  # all eight basket shares trade from November 2016
        self.set_cash(CASH)
        self.set_warm_up(TREND_DAYS + 5, Resolution.DAILY)
        self.closes = {}
        self.stocks = {}
        for ticker in [t for members in GROUPS.values() for t in members]:
            stock = self.add_equity(ticker, Resolution.DAILY, fill_forward=False)
            stock.set_fee_model(ConstantFeeModel(0))
            stock.set_slippage_model(ConstantSlippageModel(COST))
            self.stocks[ticker] = stock
            self.closes[ticker] = []

    def on_data(self, data):
        if data.bars.count == 0:  # a dividend or split without prices
            return
        prices = {}
        for ticker, stock in self.stocks.items():
            if data.bars.contains_key(stock.symbol):
                prices[ticker] = data.bars[stock.symbol].close
            self.closes[ticker].append(prices.get(ticker))
        if self.is_warming_up:
            return
        hours = next(iter(self.stocks.values())).exchange.hours
        if not is_expiry(self.time.date(), lambda d: hours.is_date_open(datetime(d.year, d.month, d.day))):
            return
        holdings = {t: int(s.holdings.quantity) for t, s in self.stocks.items()}
        for ticker, shares in orders(SIGNALS[SIGNAL](self.closes, GROUPS), prices, holdings, AMOUNT).items():
            self.market_on_close_order(self.stocks[ticker].symbol, shares)  # after today's close, so it fills at the next one
