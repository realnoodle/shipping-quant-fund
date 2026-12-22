import unittest
from datetime import date, timedelta

from fund.expiry import is_expiry, third_friday


class Expiry(unittest.TestCase):
    def test_third_fridays(self):
        for y, m, d in [(2022, 12, 16), (2019, 2, 15), (2020, 5, 15), (2021, 10, 15)]:
            self.assertEqual(third_friday(y, m), date(y, m, d))

    def test_one_expiry_a_month_moved_earlier_for_good_friday(self):
        closed = {date(1992, 4, 17), date(2000, 4, 21), date(2003, 4, 18), date(2008, 3, 21), date(2014, 4, 18), date(2019, 4, 19), date(2022, 4, 15)}
        days = [date(1990, 1, 1) + timedelta(i) for i in range((date(2023, 1, 1) - date(1990, 1, 1)).days)]
        is_open = lambda d: d.weekday() < 5 and d not in closed
        found = [d for d in days if is_expiry(d, is_open)]
        self.assertEqual(len(found), 396)
        self.assertEqual(len({(d.year, d.month) for d in found}), 396)
        self.assertEqual([d for d in found if d.weekday() != 4], [d - timedelta(1) for d in sorted(closed)])


if __name__ == "__main__":
    unittest.main()
