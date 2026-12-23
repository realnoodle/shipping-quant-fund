"""The running paper account: its record, its checks and its conversion to kroner. All prices are made up."""
import random
import unittest
from datetime import date, timedelta

from fund.expiry import HOLIDAYS, is_expiry
from fund.monitor import average_paid, broken_limits, compare, in_force, late, share_of_past_below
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
    old = {"through": "2027-01-20", "decisions": [], "trades": [trade("AAA", 10, 100.0)], "corrections": []}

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
        past = [100, 110, 100, 1000, 990]  # in kroner: +10, -10, +900, -10
        self.assertEqual(share_of_past_below(0, 1, past), 1 / 2)
        self.assertEqual(share_of_past_below(-10, 1, past), 0)  # -10 is the same loss at 110 and at 1,000
        self.assertIsNone(share_of_past_below(0, 9, past))


class Kroner(unittest.TestCase):
    prices = {"SPY": [[f"2027-01-0{d}", 1, 1] for d in (4, 5, 6, 7)], "NOK=X": [["2027-01-04", 10, 10], ["2027-01-06", 10.4, 10.4]],
              "AAA": [["2027-01-04", 20, 19], ["2027-01-05", 19, 19], ["2027-01-07", 30, 30]]}

    def test_dividends_missing_days_and_the_unfinished_day(self):
        days, adjusted, paid, dividends, no_rate = paper.in_kroner(self.prices, ["AAA"], "2027-01-07")
        self.assertEqual((days[-1], no_rate), (date(2027, 1, 6), [date(2027, 1, 5)]))
        self.assertEqual((adjusted["AAA"], paid["AAA"]), ([19, 19, None], [200, 190, None]))
        self.assertAlmostEqual(dividends["AAA"][1], 10)  # one dollar on the second day, at the last known rate of 10
        self.assertEqual(dividends["AAA"][::2], [0, 0])

    def test_a_wrong_rate_is_ignored_and_a_lasting_move_is_kept(self):
        def usable(*rates):
            days = [f"day {i}" for i in range(len(rates))]
            return [paper.usable_rates(days, dict(zip(days, rates))).get(d) for d in days]
        self.assertEqual(usable(10, 7, 10.1), [10, None, 10.1])
        self.assertEqual(usable(10, 13, None, 10.1), [10, None, None, 10.1])
        self.assertEqual(usable(10, 7), [10, None])  # the newest day cannot be confirmed yet
        self.assertEqual(usable(10, 11, 11.2), [10, 11, 11.2])  # a real move
        self.assertEqual(usable(10, 7, 11, 11.2), [10, None, 11, 11.2])  # an error in the middle of a real move
        self.assertEqual(usable(10, 10.49), [10, 10.49])
        self.assertEqual(usable(10, 10.51), [10, None])

    def test_dividends_go_to_shares_held_the_day_before(self):
        days, _ = made_up([], 20)  # decided on row 12, bought on row 13
        for row, extra in ((13, 0), (14, 100)):
            dividends = {"AAA": [100 / 50 if i == row else 0 for i in range(20)]}
            a = run(basket, days, {"AAA": [1.0] * 20}, {"a": ["AAA"]}, cash=10_000, amount=1_000, cost=0, start=days[0], paid={"AAA": [20.0] * 20}, dividends=dividends)
            self.assertEqual([(t["shares"], t["price"]) for t in a["trades"]], [(50, 20.0)])
            self.assertAlmostEqual(a["values"][-1][1], 10_000 + extra)


class Daily(unittest.TestCase):
    """Runs the account day by day. Prices are complete, except where a test takes one out."""
    start = date(2027, 1, 15)

    def setUp(self):
        self.tickers = [t for m in paper.BASKET.values() for t in m]
        weekdays = (date(2026, 11, 27) + timedelta(i) for i in range(230))
        self.days = [d for d in weekdays if d.weekday() < 5 and d not in HOLIDAYS]
        _, self.closes = made_up(self.tickers, len(self.days))
        self.closes = {t: [p or 20.0 for p in c] for t, c in self.closes.items()}
        self.expiry = self.days.index(self.start)

    def arguments(self, last, closes=None, days=None, no_rate=()):
        """What update takes on the day after row `last`."""
        n, closes, days = last + 1, closes or self.closes, days or self.days
        cut = {t: c[:n] for t, c in closes.items()}
        return (days[:n], cut, cut, {t: [0] * n for t in closes}, list(no_rate)), dict(today=self.days[last + 1], start=self.start)

    def update(self, record, last, **changes):
        data, options = self.arguments(last, **changes)
        return paper.update(record, *data, **options, past_start=self.days[0])

    def without(self, ticker, row):
        return {t: [None if t == ticker and i == row else p for i, p in enumerate(c)] for t, c in self.closes.items()}

    def test_running_every_day_gives_the_same_record_as_one_replay_and_no_late_decisions(self):
        record, end = paper.EMPTY, len(self.days) - 2
        for last in range(self.expiry - 5, end + 1):
            record, lines, _ = self.update(record, last)
            self.assertFalse([l for l in lines if "record" in l or "differently" in l or "saved" in l], lines)
        once, _, _ = self.update(paper.EMPTY, end)
        self.assertGreater(len(record["trades"]), 20)
        self.assertEqual((record["trades"], record["decisions"], record["late"]), (once["trades"], once["decisions"], []))
        self.assertEqual(len(once["late"]), len(once["decisions"]))

    def test_a_missing_newest_price_saves_nothing_and_the_next_run_recovers(self):
        for row in (self.expiry, self.expiry + 1):  # the day of the decision, and the day of the trades
            before, _, _ = self.update(paper.EMPTY, row - 1)
            gaps = {"no price for FRO": dict(closes=self.without("FRO", row)), "no price for SB ": dict(closes=self.without("SB", row)),
                    "no usable krone rate": dict(no_rate=[self.days[row]])}
            for text, gap in gaps.items():
                record, lines, needs_a_person = self.update(before, row, **gap)
                self.assertEqual((record, needs_a_person), (before, True), text)
                self.assertTrue([l for l in lines if text in l], lines)
                record, lines, needs_a_person = self.update(record, row)
                self.assertFalse(needs_a_person, lines)
                self.assertEqual(record, self.update(before, row)[0])
                self.assertEqual(record["late"], [])

    def test_a_wrong_krone_rate_never_reaches_the_record(self):
        def go(record, row, wrong=None):
            """Runs on prices up to `row`, with a wrong rate on day `wrong`."""
            days = [d.isoformat() for d in self.days]
            prices = {t: [[d, p, p] for d, p in zip(days, c)] for t, c in self.closes.items()}
            prices["SPY"], prices["NOK=X"] = [[d, 1, 1] for d in days], [[d, 7.7 if i == wrong else 10, 0] for i, d in enumerate(days)]
            today = self.days[row + 1]
            return paper.update(record, *paper.in_kroner(prices, self.tickers, today.isoformat()), today=today, start=self.start, past_start=self.days[0])
        for row in (self.expiry, self.expiry + 1):
            before, right = go(paper.EMPTY, row - 1)[0], go(paper.EMPTY, row + 1)[0]
            record, lines, needs_a_person = go(before, row, wrong=row)
            self.assertEqual((record, needs_a_person), (before, True))
            self.assertTrue([l for l in lines if "no usable krone rate" in l], lines)
            after, lines, needs_a_person = go(record, row + 1, wrong=row)  # Yahoo never corrects it: the rate before is used
            self.assertFalse(needs_a_person, lines)
            self.assertEqual(after["trades"], right["trades"])

    def test_a_missing_trading_day_is_reported_and_saves_nothing(self):
        data, options = self.arguments(self.expiry - 1)
        options["today"] = self.days[self.expiry + 1]  # the expiry itself is not in the prices yet
        record, lines, needs_a_person = paper.update(paper.EMPTY, *data, **options, past_start=self.days[0])
        self.assertEqual((record, needs_a_person), (paper.EMPTY, True))
        self.assertTrue([l for l in lines if "no New York prices for 2027-01-15" in l], lines)

    def test_a_split_stops_the_record_until_a_person_accepts_it(self):
        row = self.expiry + 5
        record, _, _ = self.update(paper.EMPTY, row)
        split = {t: [p / 2 for p in c] if t == "FRO" else c for t, c in self.closes.items()}
        stuck, _, needs_a_person = self.update(record, row + 1, closes=split)
        self.assertEqual((stuck, needs_a_person), (record, True))
        data, options = self.arguments(row + 1, closes=split)
        fixed = paper.accepted(record, *data, **options, reason="FRO split 2 for 1")
        self.assertEqual((fixed["trades"], fixed["decisions"], fixed["through"]), (record["trades"], record["decisions"], record["through"]))
        self.assertEqual((fixed["corrections"][0]["reason"], fixed["corrections"][0]["date"]), ("FRO split 2 for 1", self.days[row + 2].isoformat()))
        for last in range(row + 1, self.expiry + 40):  # past the next expiry
            fixed, lines, _ = self.update(fixed, last, closes=split)
            self.assertFalse([l for l in lines if "differently" in l or "missing" in l], lines)
        self.assertGreater(len(fixed["decisions"]), 1)
        self.assertEqual(in_force(fixed, "trades"), self.update(paper.EMPTY, last, closes=split)[0]["trades"])
        back = paper.accepted(fixed, *self.arguments(last)[0], today=options["today"], start=self.start, reason="the split was an error")  # a second correction
        self.assertEqual(len(back["corrections"]), 2)
        self.assertEqual(self.update(back, last)[0], {**back, "through": self.days[last].isoformat()})

    def test_a_correction_needs_a_reason_a_difference_and_complete_prices(self):
        row = self.expiry + 5
        record, _, _ = self.update(paper.EMPTY, row)
        changed = {**self.closes, "FRO": [p / 2 for p in self.closes["FRO"]]}
        for reason, gap in ((" ", dict(closes=changed)), ("split", {}), ("split", dict(closes=changed, no_rate=[self.days[row]]))):
            data, options = self.arguments(row, **gap)
            with self.assertRaises(ValueError):
                paper.accepted(record, *data, **options, reason=reason)

    def test_the_expiry_before_a_listed_holiday_is_known_in_advance(self):
        for holiday in (date(2026, 6, 19), date(2027, 6, 18)):
            thursday = holiday.replace(day=holiday.day - 1)
            closes = {"AAA": [10.0]}
            a = run(basket, [thursday], closes, {"a": ["AAA"]}, cash=10_000, amount=1_000, cost=0, start=thursday)
            self.assertEqual(a["pending"], {"AAA": 100})
        self.assertFalse(is_expiry(date(2027, 6, 18), lambda d: d != date(2027, 6, 18)))


if __name__ == "__main__":
    unittest.main()
