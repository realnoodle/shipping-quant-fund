"""Signals, sizing and the paper account. All prices are made up."""
import random
import unittest
from datetime import date, datetime, timedelta
from unittest import mock

from fund.paper import run
from fund.portfolio import orders
from fund.signals import SIGNALS, TREND_DAYS, basket, equal_weight_index, trend
from fund.universe import BASKET
from scripts.replay import table

GROUPS = {"a": ["AAA", "BBB"], "b": ["CCC"]}


def made_up(tickers, n, seed=1):
    """n weekdays from January 2020 and random walks with some prices missing."""
    rng, days = random.Random(seed), []
    day = date(2020, 1, 1)
    while len(days) < n:
        if day.weekday() < 5:
            days.append(day)
        day += timedelta(1)
    closes = {}
    for t in tickers:
        price, closes[t] = 20.0, []
        for _ in days:
            price *= 1 + rng.gauss(0, 0.03)
            closes[t].append(None if rng.random() < 0.01 else price)
    return days, closes


class Signals(unittest.TestCase):
    def test_basket_holds_everything(self):
        self.assertEqual(basket({}, GROUPS), {"AAA": 1, "BBB": 1, "CCC": 1})

    def test_index_averages_returns_and_lets_a_member_join_late(self):
        index = equal_weight_index([[9, 10, 11, 11], [9, None, 50, 60]], 3)
        self.assertEqual(len(index), 3)
        self.assertAlmostEqual(index[1], 1.1)
        self.assertAlmostEqual(index[2], 1.1 * 1.1)

    def test_trend_follows_each_segment_and_waits_for_enough_days(self):
        up, down = [100 + i for i in range(TREND_DAYS)], [500 - i for i in range(TREND_DAYS)]
        self.assertEqual(trend({"AAA": up, "BBB": up, "CCC": down}, GROUPS), {"AAA": 1, "BBB": 1, "CCC": 0})
        self.assertEqual(trend({"AAA": up[1:], "BBB": up[1:], "CCC": up[1:]}, GROUPS), {"AAA": 0, "BBB": 0, "CCC": 0})
        flat = [100] * TREND_DAYS  # exactly on the average is not above it
        self.assertEqual(trend({"AAA": flat, "BBB": flat, "CCC": flat}, GROUPS)["AAA"], 0)


class Portfolio(unittest.TestCase):
    def test_no_more_is_bought_of_a_share_below_its_average_price(self):
        signal, held = {"AAA": 1, "BBB": 1, "CCC": 1, "DDD": 0}, {"AAA": 10, "BBB": 10, "DDD": 10}
        prices, average = {"AAA": 9, "BBB": 10, "CCC": 5, "DDD": 5}, {"AAA": 10, "BBB": 10, "DDD": 10}
        self.assertEqual(orders(signal, prices, held, 200, average), {"BBB": 10, "CCC": 40, "DDD": -10})  # exactly at the price paid is not a fall
        self.assertEqual(orders(signal, prices, held, 200)["AAA"], 12)

    def test_whole_shares_rounded_down_against_what_is_held(self):
        got = orders({"AAA": 1, "BBB": 0, "CCC": 1, "DDD": 1}, {"AAA": 30, "BBB": 10, "CCC": None, "DDD": 50}, {"AAA": 1, "BBB": 7, "DDD": 2}, 100)
        self.assertEqual(got, {"AAA": 2, "BBB": -7})  # CCC has no price, DDD is already right


class Paper(unittest.TestCase):
    settings = dict(cash=10_000, amount=1_000, cost=0.003, start=date(2020, 1, 1))

    def test_decides_on_expiry_and_trades_at_the_next_close(self):
        days, _ = made_up([], 20)
        closes = {"AAA": [10.0 + i for i in range(20)]}  # expiry 17 January 2020 is row 12, at 22
        a = run(basket, days, closes, {"a": ["AAA"]}, **self.settings)
        self.assertEqual(days[12], date(2020, 1, 17))
        self.assertEqual(a["trades"], [{"date": "2020-01-20", "ticker": "AAA", "shares": 45, "price": 23.0, "cost": 45 * 23 * 0.003}])
        self.assertAlmostEqual(a["values"][-1][1], 10_000 + 45 * (29 - 23) - 45 * 23 * 0.003)

    def test_a_missing_price_delays_the_trade(self):
        days, _ = made_up([], 20)
        a = run(basket, days, {"AAA": [10.0] * 13 + [None, 12.0] + [10.0] * 5}, {"a": ["AAA"]}, **self.settings)
        self.assertEqual([(t["date"], t["price"]) for t in a["trades"]], [("2020-01-21", 12.0)])

    def test_nothing_after_the_decision_changes_it(self):
        days, closes = made_up(["AAA", "BBB", "CCC"], 600)
        full = run(trend, days, closes, GROUPS, **self.settings)
        self.assertGreater(len(full["trades"]), 10)
        for cut in range(300, 600, 25):
            part = run(trend, days[:cut], {t: c[:cut] for t, c in closes.items()}, GROUPS, **self.settings)
            self.assertEqual(part["trades"], [t for t in full["trades"] if t["date"] <= days[cut - 1].isoformat()])


class Replay(unittest.TestCase):
    def test_table_uses_adjusted_closes_and_marks_missing_days(self):
        prices = {"SPY": [["2024-01-02", 1, 1], ["2024-01-03", 1, 1]], "AAA": [["2024-01-03", 10, 9]]}
        self.assertEqual(table(prices, ["AAA"]), ([date(2024, 1, 2), date(2024, 1, 3)], {"AAA": [None, 9]}))


class Box:
    def __init__(self, **values):
        self.__dict__.update(values)


class FakeAlgorithm:
    """Imitates the few parts of QuantConnect that quantconnect/main.py uses, as its documentation describes them."""
    live_mode = is_warming_up = False

    def __init__(self):
        self.sent, self.stocks_by_symbol = {}, {}

    def set_start_date(self, *_): pass
    def set_cash(self, *_): pass
    def set_warm_up(self, *_): pass

    def add_equity(self, ticker, *_, **__):
        hours = Box(is_date_open=lambda d: d.weekday() < 5)
        stock = Box(symbol=ticker, holdings=Box(quantity=0), exchange=Box(hours=hours),
                                      set_fee_model=lambda _: None, set_slippage_model=lambda _: None)
        self.stocks_by_symbol[ticker] = stock
        return stock

    def market_on_close_order(self, symbol, shares):
        self.sent[symbol] = shares


class Bars(dict):
    count = property(len)
    contains_key = dict.__contains__


class QuantConnect(unittest.TestCase):
    def load(self):
        fake = Box()
        fake.QCAlgorithm, fake.Resolution = FakeAlgorithm, Box(DAILY=1)
        fake.ConstantFeeModel = fake.ConstantSlippageModel = lambda x: x
        with mock.patch.dict("sys.modules", {"AlgorithmImports": fake}):
            from quantconnect import main
        return main

    def test_the_same_signal_gives_the_same_trades_there_and_here(self):
        main = self.load()
        days, closes = made_up([t for m in BASKET.values() for t in m], 700)
        closes = {t: [p or 20.0 for p in c] for t, c in closes.items()}  # a late fill works differently there, so no missing prices
        for name, signal in SIGNALS.items():
            here = run(signal, days, closes, BASKET, cash=main.CASH, amount=main.AMOUNT, cost=main.COST, start=days[0])
            there, trades = main.ShippingFund(), []
            main.SIGNAL = name
            there.initialize()
            for i, day in enumerate(days):
                for symbol, shares in there.sent.items():
                    there.stocks_by_symbol[symbol].holdings.quantity += shares
                    trades.append((day.isoformat(), symbol, shares, closes[symbol][i]))
                there.sent = {}
                there.time = main.datetime(day.year, day.month, day.day, 16)
                there.on_data(Box(bars=Bars({t: Box(close=c[i]) for t, c in closes.items()})))
            self.assertGreater(len(trades), 50)
            self.assertEqual(trades, [(t["date"], t["ticker"], t["shares"], t["price"]) for t in here["trades"]])

    def test_it_refuses_to_run_live(self):
        algorithm = self.load().ShippingFund()
        algorithm.live_mode = True
        with self.assertRaisesRegex(RuntimeError, "Backtests only"):
            algorithm.initialize()


if __name__ == "__main__":
    unittest.main()
