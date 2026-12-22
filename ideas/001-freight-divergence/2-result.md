# Result: Buy dry bulk shares for one month when the dry bulk freight fund rose over the past month and the shares did not

## Answer

**Failed: t is 1.03, and the pass mark is at least 2.0 from at least 12 trades (there were 15).** By the idea's own table, it is dropped.

## Numbers

Returns are averages per month, from the entry close to the exit close. The uncertainty is one standard error.

| | Signal months | Other months | Difference | Uncertainty | t |
|---|---|---|---|---|---|
| **After costs (main number)** | 5.99% (15 trades) | 0.93% (87 months) | 5.05 points | 4.93 points | **1.03** |
| Before costs | 6.99% (15 trades) | 0.93% (87 months) | 6.05 points | 4.93 points | 1.23 |

The assumed cost is 0.5% to buy and 0.5% to sell. As the rule says, it is taken from the signal trades only. The standard deviation is 18.36% in signal months and 12.43% in other months.

| Simple alternative | Average month | Signal trades after costs, minus this |
|---|---|---|
| Holding the four shares, no costs | 1.82% (102 months, uncertainty 1.34 points) | 4.17 points |
| Same trade every month, after 1.0 point of costs | 0.82% (102 months) | 5.17 points |

No uncertainty is given for the differences in this table, because the 15 trades are also part of the 102 months.

Background only. None of this can change the verdict:

- 10 of the 15 trades gained after costs.
- Worst trade: signal on 15 October 2021, -21.82% before costs and -22.82% after.
- Best trade: signal on 16 April 2021, +47.51% before costs. Without it, the average after costs falls from 5.99% to 3.09% (14 trades), and t to 0.51.

| Company | Signal months, after costs (15) | Other months, no costs (87) | t |
|---|---|---|---|
| SBLK | 7.18% | 1.28% | 1.37 |
| GNK | 7.18% | 0.67% | 1.33 |
| SB | 7.40% | 1.25% | 0.85 |
| DSX | 2.20% | 0.53% | 0.37 |

All 15 trades:

| Signal | Freight | Shares | Bought | Sold | Return before costs |
|---|---|---|---|---|---|
| 2018-07-20 | 8.31% | -9.38% | 2018-07-23 | 2018-08-20 | -6.32% |
| 2018-08-17 | 4.71% | -8.64% | 2018-08-20 | 2018-09-24 | -2.97% |
| 2018-12-21 | 17.15% | -11.53% | 2018-12-24 | 2019-01-22 | 8.19% |
| 2019-05-17 | 12.12% | -0.74% | 2019-05-20 | 2019-06-24 | -3.58% |
| 2019-06-21 | 5.53% | -2.50% | 2019-06-24 | 2019-07-22 | 38.60% |
| 2019-08-16 | 3.53% | -15.93% | 2019-08-19 | 2019-09-23 | 5.01% |
| 2020-07-17 | 9.97% | -13.90% | 2020-07-20 | 2020-08-24 | 6.86% |
| 2021-04-16 | 1.12% | -10.20% | 2021-04-19 | 2021-05-24 | 47.51% |
| 2021-10-15 | 14.87% | -8.91% | 2021-10-18 | 2021-11-22 | -21.82% |
| 2022-12-16 | 27.36% | -0.68% | 2022-12-19 | 2023-01-23 | 13.23% |
| 2023-03-17 | 51.06% | -5.57% | 2023-03-20 | 2023-04-24 | 7.69% |
| 2023-09-15 | 2.81% | -2.13% | 2023-09-18 | 2023-10-23 | 1.56% |
| 2024-11-15 | 3.41% | -2.22% | 2024-11-18 | 2024-12-23 | -17.94% |
| 2025-06-20 | 4.11% | -0.06% | 2025-06-23 | 2025-07-21 | 9.10% |
| 2026-07-17 | 9.42% | -0.32% | 2026-07-20 | 2026-08-24 | 19.70% |

**The signal on 18 December 2026 is off.** Freight rose 20.05% over the month, but the shares rose 11.85% too.

## Data used

Daily adjusted closes from Yahoo Finance's chart endpoint (unofficial access), downloaded on 22 December 2026. Only rows up to 18 December 2026 were saved and used.

| Series | First date used | Newest date | First trade according to Yahoo | Missing prices |
|---|---|---|---|---|
| BDRY | 22 March 2018 | 18 December 2026 | 22 March 2018 | 0 |
| SBLK | 22 March 2018 | 18 December 2026 | 3 December 2007 | 0 |
| GNK | 22 March 2018 | 18 December 2026 | 15 July 2014 | 0 |
| SB | 22 March 2018 | 18 December 2026 | 30 May 2008 | 0 |
| DSX | 22 March 2018 | 18 December 2026 | 23 March 2005 | 0 |

- There are 2,199 trading dates. The first expiry is 20 April 2018 and 102 months were tested, both as the idea expected. No month was left out.
- The rules for missing data were never used.
- For all five series, the adjusted close agrees with the raw close plus the dividends Yahoo lists. Yahoo lists no splits in the period. This checks Yahoo against itself, not against another source.
- **Old BDRY prices.** Yahoo shows no BDRY trading on 69 days, all in 2018 and 2019, and repeats an earlier price. Three were expiry dates: 18 May, 17 August and 21 December 2018. The rule counts a price as missing only when it is absent, empty or not above zero, so these prices were used. Two of the 15 signals, August and December 2018, rest on them.

## Runs

**The test was run once on real data.** Nothing was changed afterwards. The code was first tested on made-up numbers.

Before the run, the downloaded prices were checked for gaps, days without trading, large daily moves and dividend adjustments. That check worked out no signals and no monthly returns.

To repeat it, from the top folder:

```
node scripts/download.js
node ideas/001-freight-divergence/run.js
node --test test/freight-divergence.test.js
```

**Added after the decision, 22 December 2026:** the idea's own download script was removed, and the test now reads the prices from the shared `scripts/download.js`. It was run again on a fresh download with the rule unchanged, and every printed number was the same.

Behind a proxy, put `NODE_USE_ENV_PROXY=1` in front of the first command. Yahoo may revise old prices, so a later download can give slightly different numbers.

Ideas tried: 1 numbered, and at least 5 counting the four earlier checks that the idea file describes.

## Position

No position: the idea did not pass

## Weak points

- **Few trades.** With this uncertainty, the difference had to be about 9.9 points a month to pass. The result means "no edge shown", not "no edge exists".
- **Two trades carry much of the average.** They are June 2019 (+38.60%) and April 2021 (+47.51%).
- **The companies were chosen today**, and all four survived. This can flatter both signal months and other months.
- **Takeover news.** The July 2026 trade was held while Diana withdrew its bid for Genco. It was kept, as the idea requires.
- **Costs are an assumption.** Even without them, t is 1.23, so they did not decide the verdict.
- **Payouts in other forms.** If a company handed out shares or warrants that Yahoo does not list, that return is missing. This was not checked.
- **Not unseen data.** The README's earlier findings cover the same years.
