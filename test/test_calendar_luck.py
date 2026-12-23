"""The calendar luck check. All prices are made up."""
import random
import unittest
from datetime import date, timedelta
from math import sqrt
from statistics import mean, stdev

from fund.calendar_luck import MARK, SHIFTS, calendar_luck, shifted, t_value
from fund.paper import run
from fund.signals import basket

DAYS = [d for d in (date(2015, 1, 1) + timedelta(i) for i in range(2900)) if d.weekday() < 5]
GROUPS = {"a": ["AAA", "BBB"]}
SETTINGS = dict(start=date(2015, 3, 1), cash=10_000, amount=1_000, cost=0.001)


def prices(drift, seed=3):
    """drift(day) is added to each day's return."""
    rng, out = random.Random(seed), {}
    for t in GROUPS["a"]:
        price, out[t] = 1.0, []
        for d in DAYS:
            price *= 1 + rng.gauss(0, 0.01) + drift(d)
            out[t].append(price)
    return out


def one_of_two(closes, groups):
    """Holds AAA only, so that it differs from the basket."""
    return {"AAA": 1, "BBB": 0}


class Dates(unittest.TestCase):
    def test_shifted_dates(self):
        self.assertIn(date(2015, 3, 20), shifted(DAYS, 0))
        self.assertIn(date(2015, 3, 19), shifted(DAYS, -1))
        self.assertIn(date(2015, 3, 23), shifted(DAYS, 1))
        self.assertGreater(len(set.union(*(shifted(DAYS, s) for s in SHIFTS))), 0.9 * len(DAYS))

    def test_no_shift_is_the_paper_account_itself(self):
        closes = prices(lambda d: 0)
        self.assertEqual(run(basket, DAYS, closes, GROUPS, **SETTINGS)["trades"], run(basket, DAYS, closes, GROUPS, decide=shifted(DAYS, 0), **SETTINGS)["trades"])


class TValue(unittest.TestCase):
    def test_against_a_direct_calculation(self):
        rng = random.Random(1)
        ours, theirs = ([rng.gauss(m, s) for _ in range(120)] for m, s in ((0.2, 1), (0, 5)))
        months = [i // 20 for i in range(120)]
        by_month = [sum(ours[i:i + 20]) / stdev(ours) - sum(theirs[i:i + 20]) / stdev(theirs) for i in range(0, 120, 20)]
        self.assertAlmostEqual(t_value(ours, theirs, months), mean(by_month) / stdev(by_month) * sqrt(6))

    def test_the_size_of_a_position_does_not_matter(self):
        rng = random.Random(1)
        x, y = [rng.gauss(0.1, 1) for _ in range(60)], [rng.gauss(0, 1) for _ in range(60)]
        months = [i // 20 for i in range(60)]
        self.assertAlmostEqual(t_value(x, y, months), t_value([v / 2 for v in x], y, months))


class Luck(unittest.TestCase):
    def test_the_same_rule_twice_shows_nothing(self):
        out = calendar_luck(basket, basket, DAYS, prices(lambda d: 0), GROUPS, **SETTINGS)
        self.assertEqual((out["t"], set(out["versions"].values())), (0, {0}))

    def test_a_lucky_date_is_found_and_a_lasting_edge_holds(self):
        """The first rule holds shares in every other expiry month, and the made-up prices rise in exactly those months, from one trade
        to the next. The second rule holds a share that keeps rising faster than the other, whatever the date."""
        expiries = sorted(shifted(DAYS, 0))
        periods = {d: sum(e < d for e in expiries) for d in DAYS}
        by_date = {d: 0.004 if periods[DAYS[max(0, i - 1)]] % 2 else -0.004 for i, d in enumerate(DAYS)}

        def every_other(closes, groups):
            decided = DAYS[len(closes["AAA"]) - 1]
            on = sum(e < decided for e in expiries) % 2 == 0
            return {t: int(on) for t in groups["a"]}

        lucky = calendar_luck(every_other, basket, DAYS, prices(by_date.get), GROUPS, **SETTINGS)
        self.assertGreater(lucky["versions"][0], 2.77)
        self.assertLess(min(lucky["versions"].values()), 0)
        self.assertLess(lucky["t"], lucky["versions"][0])

        lasting = {"AAA": [], "BBB": prices(lambda d: 0)["BBB"]}
        rng, price = random.Random(9), 1.0
        for _ in DAYS:
            price *= 1 + rng.gauss(0.002, 0.01)
            lasting["AAA"].append(price)
        out = calendar_luck(one_of_two, basket, DAYS, lasting, GROUPS, **SETTINGS)
        self.assertGreater(out["t"], MARK)
        self.assertGreater(min(out["versions"].values()), 0)


if __name__ == "__main__":
    unittest.main()
