"""The running paper account: its record, its checks and its conversion to kroner. All prices are made up."""
import random
import unittest
from datetime import date, timedelta

from fund.expiry import is_expiry
from fund.monitor import average_paid, broken_limits, compare, late, share_of_past_below
from fund.paper import run
from fund.signals import basket
from scripts import paper


def made_up(tickers, n):
    """n weekdays from January 2020 and random walks with some prices missing."""
    rng = random.Random(1)
    days = [d for d in (date(2020, 1, 1) + timedelta(i) for i in range(2 * n)) if d.weekday() < 5][:n]
    closes = {}
    for t in tickers:
        price, closes[t] = 20.0, []
        for _ in days:
            price *= 1 + rng.gauss(0, 0.03)
            closes[t].append(None if rng.random() < 0.01 else price)
    return days, closes


def account_of(trades, value=250_000):
    return {"trades": trades, "values": [(date(2027, 1, 19), value)]}


def trade(ticker, shares, price, day="2027-01-19"):
    return {"date": day, "ticker": ticker, "shares": shares, "price": price, "cost": 0}


class Record(unittest.TestCase):
    old = {"through": "2027-01-20", "decisions": [], "trades": [trade("AAA", 10, 100.0)]}

    def check(self, trades, newest="2027-01-21"):
        return compare(self.old, {"decisions": [], "trades": trades}, newest)

    def test_new_trades_are_added_and_small_price_corrections_accepted(self):
        new = trade("AAA", -10, 110.0, "2027-01-21")
        self.assertEqual(self.check([trade("AAA", 10, 100.05), new]), ([], {"decisions": [], "trades": [new]}))

    def test_a_different_past_is_a_problem_and_adds_nothing(self):
        for trades in ([], [trade("AAA", 11, 100.0)], [trade("AAA", 10, 101.0)], [trade("BBB", 10, 100.0)],
                       [trade("AAA", 10, 100.0), trade("BBB", 1, 5.0, "2027-01-20")]):
            problems, additions = self.check(trades)
            self.assertEqual((len(problems), additions), (1, {}), trades)

    def test_old_prices_are_a_problem(self):
        self.assertEqual(len(self.check(self.old["trades"], "2027-01-19")[0]), 1)

    def test_a_decision_saved_after_its_trades_is_late(self):
        decision = {"date": "2027-01-15", "orders": {"AAA": 10}}
        self.assertEqual(late({"decisions": [decision], "trades": []}), [])
        self.assertEqual(late({"decisions": [decision], "trades": [trade("AAA", 10, 100.0)]}), ["2027-01-15"])


class Limits(unittest.TestCase):
    def test_average_price_paid(self):
        self.assertEqual(average_paid([trade("A", 10, 100), trade("A", 10, 200), trade("A", -5, 500), trade("B", 1, 1), trade("B", -1, 1)]), {"A": (15, 150)})

    def test_exactly_at_each_limit_is_allowed_and_just_over_is_not(self):
        five = [trade(t, 250, 100) for t in "ABCDE"]  # 25,000 NOK each: 7,500 planned loss, 37,500 together
        prices = dict.fromkeys("ABCDEF", 100)
        self.assertEqual(broken_limits(account_of(five), prices), [])
        self.assertEqual(len(broken_limits(account_of(five + [trade("F", 1, 100)]), prices)), 1)
        self.assertEqual(len(broken_limits(account_of([trade("A", 251, 100)]), prices)), 1)

    def test_a_fall_beyond_the_planned_loss_and_the_stop_are_reported(self):
        self.assertEqual(broken_limits(account_of([trade("A", 1, 100)]), {"A": 70}), [])
        self.assertEqual(len(broken_limits(account_of([trade("A", 1, 100)]), {"A": 69})), 1)
        self.assertEqual(len(broken_limits(account_of([], 187_500), {})), 1)
        self.assertEqual(broken_limits(account_of([], 187_501), {}), [])

    def test_share_of_past_periods_that_did_worse(self):
        past = [100, 110, 99, 108.9]  # +10%, -10%, +10%
        self.assertAlmostEqual(share_of_past_below(0, 1, past), 1 / 3)
        self.assertIsNone(share_of_past_below(0, 9, past))


class Kroner(unittest.TestCase):
    prices = {"SPY": [[f"2027-01-0{d}", 1, 1] for d in (4, 5, 6, 7)], "NOK=X": [["2027-01-04", 10, 10], ["2027-01-06", 11, 11]],
              "AAA": [["2027-01-04", 20, 19], ["2027-01-05", 19, 19], ["2027-01-07", 30, 30]]}

    def test_dividends_missing_days_and_the_unfinished_day(self):
        days, adjusted, paid, dividends = paper.in_kroner(self.prices, ["AAA"], "2027-01-07")
        self.assertEqual(days[-1], date(2027, 1, 6))
        self.assertEqual((adjusted["AAA"], paid["AAA"]), ([19, 19, None], [200, 190, None]))
        self.assertAlmostEqual(dividends["AAA"][1], 10)  # one dollar on the second day, at the last known rate of 10
        self.assertEqual(dividends["AAA"][::2], [0, 0])

    def test_dividends_go_to_shares_held_the_day_before(self):
        days, _ = made_up([], 20)  # decided on row 12, bought on row 13
        for row, extra in ((13, 0), (14, 100)):
            dividends = {"AAA": [100 / 50 if i == row else 0 for i in range(20)]}
            a = run(basket, days, {"AAA": [1.0] * 20}, {"a": ["AAA"]}, cash=10_000, amount=1_000, cost=0, start=days[0], paid={"AAA": [20.0] * 20}, dividends=dividends)
            self.assertEqual([(t["shares"], t["price"]) for t in a["trades"]], [(50, 20.0)])
            self.assertAlmostEqual(a["values"][-1][1], 10_000 + extra)


class Daily(unittest.TestCase):
    def test_running_every_day_gives_the_same_record_as_one_replay_and_no_late_decisions(self):
        tickers = [t for m in paper.BASKET.values() for t in m]
        days, closes = made_up(tickers, 200)
        none = {t: [0] * 200 for t in tickers}
        empty, start = {"through": None, "decisions": [], "trades": [], "late": []}, date(2020, 4, 1)
        record = empty
        for n in range(1, 201):
            cut = {t: c[:n] for t, c in closes.items()}
            record, lines, _ = paper.update(record, days[:n], cut, cut, none, start=start, past_start=days[0])
            self.assertFalse([l for l in lines if "record" in l or "differently" in l], lines)
        once, _, _ = paper.update(empty, days, closes, closes, none, start=start, past_start=days[0])
        self.assertGreater(len(record["trades"]), 20)
        self.assertEqual((record["trades"], record["decisions"], record["late"]), (once["trades"], once["decisions"], []))
        self.assertEqual(len(once["late"]), len(once["decisions"]))

    def test_the_expiry_before_a_listed_holiday_is_known_in_advance(self):
        for holiday in (date(2026, 6, 19), date(2027, 6, 18)):
            thursday = holiday.replace(day=holiday.day - 1)
            closes = {"AAA": [10.0]}
            a = run(basket, [thursday], closes, {"a": ["AAA"]}, cash=10_000, amount=1_000, cost=0, start=thursday)
            self.assertEqual(a["pending"], {"AAA": 100})
        self.assertFalse(is_expiry(date(2027, 6, 18), lambda d: d != date(2027, 6, 18)))


if __name__ == "__main__":
    unittest.main()
