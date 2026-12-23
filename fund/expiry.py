"""Monthly option expiries: the third Friday, or the last trading day before it when that is a holiday."""
from datetime import date, timedelta

# Weekdays on which New York is closed, from the NYSE calendars for 2026 to 2028. Add later years, and any extra closing, here.
HOLIDAYS = {date(y, m, d) for y, closed in {
    2026: [(1, 1), (1, 19), (2, 16), (4, 3), (5, 25), (6, 19), (7, 3), (9, 7), (11, 26), (12, 25)],
    2027: [(1, 1), (1, 18), (2, 15), (3, 26), (5, 31), (6, 18), (7, 5), (9, 6), (11, 25), (12, 24)],
    2028: [(1, 17), (2, 21), (4, 14), (5, 29), (6, 19), (7, 4), (9, 4), (11, 23), (12, 25)],
}.items() for m, d in closed}


def third_friday(year, month):
    first = date(year, month, 1)
    return first + timedelta((4 - first.weekday()) % 7 + 14)


def missing_days(days, first, end):
    """Trading days from `first` up to but not including `end` that are not in `days`."""
    known, weekdays = set(days), (first + timedelta(i) for i in range((end - first).days))
    return [d for d in weekdays if d.weekday() < 5 and d not in HOLIDAYS and d not in known]


def is_expiry(day, is_open):
    """is_open(date) says whether the exchange trades that day. Holidays are published in advance, so this uses no future data."""
    expiry = third_friday(day.year, day.month)
    while expiry >= day and not is_open(expiry):
        expiry -= timedelta(1)
    return day == expiry
