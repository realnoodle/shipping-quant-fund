"""Monthly option expiries: the third Friday, or the last trading day before it when that is a holiday."""
from datetime import date, timedelta


def third_friday(year, month):
    first = date(year, month, 1)
    return first + timedelta((4 - first.weekday()) % 7 + 14)


def is_expiry(day, is_open):
    """is_open(date) says whether the exchange trades that day. Holidays are published in advance, so this uses no future data."""
    expiry = third_friday(day.year, day.month)
    while not is_open(expiry):
        expiry -= timedelta(1)
    return day == expiry
