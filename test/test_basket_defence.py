"""The basket's defence replays the monthly buying-back in its own small loop. All prices here are made up."""
import unittest
from datetime import date, timedelta

from fund.expiry import is_expiry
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


if __name__ == "__main__":
    unittest.main()
