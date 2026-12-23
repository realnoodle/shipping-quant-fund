"""The basket's defence replays the monthly buying-back in its own small loop. All prices here are made up."""
import unittest
from datetime import date, timedelta

from fund.expiry import is_expiry
from fund.monitor import broken_limits
from fund.paper import run
from fund.signals import basket
from scripts.basket_defence import top_ups
from scripts.paper import SETTINGS


class BuyingBack(unittest.TestCase):
    def setUp(self):
        self.days = [d for i in range(200) if (d := date(2025, 1, 1) + timedelta(i)).weekday() < 5]
        n = len(self.days)
        self.paid = {"AAA": [100 * 0.99 ** i for i in range(n)], "BBB": [50 * 1.004 ** i for i in range(n)]}  # one falls, one rises
        self.dividends = {t: [0.1 if i % 40 == 0 else 0 for i in range(n)] for t in self.paid}
        self.marks = [d for d in self.days if is_expiry(d, set(self.days).__contains__)]

    def result(self, rule):
        return top_ups(self.days, self.paid, self.dividends, self.marks, self.days[0], self.days[-1], rule)

    def test_both_rules_match_the_paper_account(self):
        for rule, top_up in (("always", True), ("never", False)):
            account = run(basket, self.days, self.paid, {"x": list(self.paid)}, start=self.days[0], dividends=self.dividends, **{**SETTINGS, "top_up": top_up})
            profits = [v - SETTINGS["cash"] for _, v in account["values"]]
            self.assertAlmostEqual(self.result(rule)[0], profits[-1], places=6)
            self.assertAlmostEqual(self.result(rule)[1], min(profits), places=6)

    def test_the_running_account_does_not_buy_after_a_fall(self):
        self.assertIs(SETTINGS["top_up"], False)
        account = run(basket, self.days, self.paid, {"x": list(self.paid)}, start=self.days[0], dividends=self.dividends, **SETTINGS)
        self.assertEqual(sum(t["ticker"] == "AAA" for t in account["trades"]), 1)  # the first purchase only
        self.assertTrue(any(t["ticker"] == "BBB" and t["shares"] < 0 for t in account["trades"]))  # the riser is still trimmed

    def test_never_loses_less_on_a_share_that_keeps_falling(self):
        self.assertGreater(self.result("never")[0], self.result("always")[0])

    def test_nothing_is_bought_after_the_stop_even_after_a_recovery(self):
        n = len(self.days)
        paid = {"AAA": [100 if i < 30 else 20 if i < 60 else 110 - i / 10 for i in range(n)]}  # falls 80%, then comes back and slowly falls
        settings = dict(cash=1_000, amount=1_000, cost=0, start=self.days[0])
        free = run(basket, self.days, paid, {"x": ["AAA"]}, **settings)
        stopped = run(basket, self.days, paid, {"x": ["AAA"]}, stop_buying_at=750, **settings)
        self.assertTrue(any(t["shares"] > 0 for t in free["trades"][1:]))
        self.assertEqual([t["shares"] > 0 for t in stopped["trades"]][0], True)
        self.assertFalse(any(t["shares"] > 0 for t in stopped["trades"][1:]))
        self.assertGreater(stopped["values"][-1][1], 750)
        self.assertEqual(len([p for p in broken_limits(stopped, {"AAA": 110}) if p.startswith("stopped on")]), 1)  # still reported after the recovery

    def test_a_purchase_waiting_for_a_price_is_dropped_at_the_stop(self):
        n, first = len(self.days), self.days.index(self.marks[0])
        paid = {"AAA": [100 if i < first + 3 else 20 for i in range(n)], "BBB": [None if first < i < first + 10 else 50 for i in range(n)]}
        settings = dict(cash=2_000, amount=1_000, cost=0, start=self.days[0], top_up=False)
        bought = lambda **stop: {t["ticker"] for t in run(basket, self.days, paid, {"x": list(paid)}, **settings, **stop)["trades"]}
        self.assertEqual(bought(), {"AAA", "BBB"})
        self.assertEqual(bought(stop_buying_at=1_500), {"AAA"})

    def test_sales_go_on_after_the_stop(self):
        first = self.days.index(self.marks[0])
        paid = {"AAA": [100 if i < first + 3 else 20 if i < first + 6 else 200 for i in range(len(self.days))]}
        trades = run(basket, self.days, paid, {"x": ["AAA"]}, cash=1_000, amount=1_000, cost=0, start=self.days[0], stop_buying_at=750)["trades"]
        self.assertEqual([t["shares"] for t in trades], [10, -5])


if __name__ == "__main__":
    unittest.main()
