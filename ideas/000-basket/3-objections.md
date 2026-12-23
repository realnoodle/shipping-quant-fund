# Case against: Hold eight shipping shares as the yardstick

## Strongest objection
**The planned loss of 30,000 NOK is not a tail estimate, and the ten-year record starts just after the slump that shows it.** I ran the same rule from the expiry of January 2015 with the seven shares that then traded (INSW had not listed), at 12,500 NOK each, 87,500 NOK in all (calculated):

- By 10 February 2016 it had lost **82,900 NOK**, 2.8 times the planned loss for the full basket.
- It passed the owner's 62,500 NOK stop-and-review line on 11 January 2016.
- Without the monthly top-ups the low was -50,200 NOK. **Buying back to 12,500 NOK each month added about 32,600 NOK to the loss.**

The 30% count assumes one fall. The rule puts new money into fallers after every fall, so losses add up from month to month. No rule says when that ends.

This is one episode, and the rule was back above zero by April 2017, but only by buying on past that line.

## Main number, recomputed
My own code, from Yahoo Finance prices to 21 December 2026. Bought on 19 December 2016 and valued on 21 December 2026, the trading days after the two expiries. 120 months, whole shares, dividends before tax, 0.3% cost including a final sale, the two wrong krone rates replaced by the previous day's.

| | Mine | `scripts/basket_defence.py`, run afterwards |
|---|---|---|
| Average profit a year | **32,130 NOK** | 32,371 |
| Standard deviation a year, from months | **33,021 NOK** | 33,236 |
| Deepest fall, daily values | **-57,393 NOK** (21 May 2024 to 4 April 2025) | -57,874 |

**They agree within 1%.** I did not trace the small gap. Valuing on expiry days, as the script does, does not close it. The standard deviation of the ten separate years is 36,463 NOK.

Uncertainty: the 95% range for the average is about 11,700 to 52,600 NOK a year.

## Other objections
1. **Missing companies (sourced, size unknown).** All eight still exist. Slumps left shareholders of others with little or nothing:
   - General Maritime, tankers, 2012: shares extinguished, nothing paid ([PR Newswire](https://prnewswire.com/news-releases/general-maritime-announces-confirmation-of-plan-of-reorganization-150059345.html)).
   - Eagle Bulk, dry bulk, 2014: the plan offered 0.5% of the new shares plus warrants ([MarineLink](https://www.marinelink.com/amp/news/bankruptcy-shipping-files374367)).
   - Genco, which is in this basket, 2014: the plan offered them warrants ([Financier Worldwide](https://www.financierworldwide.com/genco-shipping-sinks-into-bankruptcy)).
2. **The shares were chosen with 2026 volume (calculated).** The past figures apply that choice back to 2016. TNK, NAT and DSX, the three other tanker and dry bulk shares with prices for the whole period, made 22,835 NOK a year under the same rule, against 32,130. All eleven made 29,510.
3. **The profit came when freight rose (calculated).** BDRY, a fund of dry bulk freight contracts, measures freight from April 2018. These are same-month moves, so they are no trading signal.

   | Average a month | BDRY up (51 months) | BDRY down (53 months) |
   |---|---|---|
   | Whole basket | +5,576 NOK | +27 NOK |
   | Dry bulk four alone, 100,000 NOK | +7,116 NOK | -2,355 NOK |

   For tankers, BWET gives only 14 down months, too few to judge.
4. **Uneven over time (calculated).** 2016 to 2020 made 12,561 NOK a year, the six years after it 45,175. Three of ten years lost money. Without the three best months the average is 23,405 NOK, so a few months do not carry the whole result.
5. **No better paid for the risk than a broad index (calculated).** The S&P 500 (SPY), same money and dates, made 15,593 NOK a year with a deepest fall of 25,755. Profit per unit of risk was 0.97 for both on expiry days. Beating the basket in kroner alone would prove little.
6. **Understated costs: minor (calculated).** At 1% instead of 0.3%, the average is still 31,140 NOK. The real gaps between bid and ask are not recorded yet. Dividends, about 5,100 NOK a year of the profit, are before tax.

Use of future data in the monthly decisions: none found. Overlapping trades: none found in the main number.

## Worst past period
**In our prices: July 2015 to February 2016.** The seven-share version fell 85,500 NOK from its peak. The Baltic Dry Index of dry bulk freight rates reached its record low of 290 on 10 February 2016 ([Wikipedia](https://en.wikipedia.org/wiki/Baltic_Dry_Index)).

| Slump | Does the data reach it? |
|---|---|
| After 2008 | **No.** The index fell 94%, from 11,793 in May to 663 in December 2008 (same source) |
| 2014 to 2016 | **Partly.** Prices start on 2 January 2015, so 2014 is missing. The main number starts after it |
| 2020 | **Yes.** Worst day -16,204 NOK, on 16 March. The worst month between trading days began on 21 January: -20,773 NOK |

## What would answer me
1. A written rule, before 15 January 2027, for when topping up stops, for example once the account's loss reaches a set amount. The owner decides it. Without one, the defence should state a tail loss of at least 82,900 NOK beside the planned 30,000.
2. The 2015 to 2016 run shown beside the ten-year figures.
3. A run with delisted and bankrupt companies, chosen by the volume known at the time, reaching back to 2008.
4. Later ideas also compared per unit of risk.
5. Real bid and ask prices recorded from the first trade.
