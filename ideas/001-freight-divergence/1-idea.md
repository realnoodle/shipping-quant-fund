# Buy dry bulk shares for one month when the dry bulk freight fund rose over the past month and the shares did not

Decision date: 18 December 2026, a monthly expiry. No price after that day's close may be used. The rule was written before it was run, and no price data was opened to write it.

## Why it might work

Freight rates drive the profits of dry bulk companies. If freight contracts rise and the shares do not, one of two things is true: the share market is slow, or it has a good reason to disagree. This idea bets on the first.

**Who is on the other side.** Investors who sell shipping shares because the whole market is falling, or who follow the companies' reports and not freight contracts.

**Why they would leave the money behind.** The companies are small for large funds, and freight contracts are a specialist market. This is our argument, not a sourced fact.

**Outside support, which is indirect.** Alizadeh and Muradoglu (2014) report that changes in freight rates predict US and international stock returns, and explain it by investors reacting slowly to freight information ([abstract](https://ideas.repec.org/a/eee/intfin/v33y2014icp445-461.html), Journal of International Financial Markets, Institutions and Money, vol. 33). They used US size and sector indices. Whether it holds for shipping shares is not confirmed. Only the abstract was read.

**Why it might not work.**

- Shares look years ahead, while the fund holds contracts one to six months out. A short jump in freight may rightly leave the shares unmoved.
- The fund can rise for reasons other than higher freight rates, such as a contract closing the gap to today's rate, or buyers paying more than the fund's contents are worth.

**Dry bulk only.** The tanker fund BWET started in May 2023, which gives too few months. Testing tankers would be a new idea with its own number.

## Data

All prices are daily, in US dollars, from Yahoo Finance's chart endpoint (`query1.finance.yahoo.com`). Access is unofficial (README, data notes). Use the adjusted close (`adjclose`), which should account for splits and dividends. Downloads stay in `data/raw/`.

| Series | What it is | First date | Known when |
|---|---|---|---|
| BDRY | Fund holding dry bulk freight contracts | 22 March 2018 | After the New York close that day |
| SBLK | Star Bulk Carriers | Before March 2018: not confirmed | Same |
| GNK | Genco Shipping & Trading | Before March 2018: not confirmed | Same |
| SB | Safe Bulkers | Before March 2018: not confirmed | Same |
| DSX | Diana Shipping | Before March 2018: not confirmed | Same |

The analyst reports the first and last date actually received for each series.

Facts behind the table:

| Fact | Source and date |
|---|---|
| BDRY launched on 22 March 2018. It held 50% Capesize, 40% Panamax and 10% Supramax contracts, one to six months out | [Financial Advisor](https://www.fa-mag.com/news/dry-bulk-shipping-etf-launches-37773.html), 22 March 2018 |
| The same mix still applied, with total expenses of 3.50% a year | [Amplify](https://amplifyetfs.com/bdry/), page dated 21 December 2026. This is after the decision date, so it is background only and the rule does not use it |
| Star Bulk works in dry bulk, trades on Nasdaq as SBLK, and charters its ships mainly in the spot market | [20-F for 2019](https://www.sec.gov/Archives/edgar/data/1386716/000114036120007197/form20f.htm) |
| Genco owns only dry bulk ships and trades on the NYSE as GNK. On 25 February 2020, 30 ships were on spot voyages and 20 on fixed-rate charters | [10-K for 2019](https://www.sec.gov/Archives/edgar/data/1326200/000155837020001543/gnk-20191231x10k.htm) |
| Safe Bulkers owns dry bulk ships and is listed on the NYSE. The ticker SB was not confirmed in the text read | [20-F for 2014](https://www.sec.gov/Archives/edgar/data/1434754/000093041315001149/c80576_20f.htm) |
| Diana owns dry bulk ships, trades on the NYSE as DSX, and mainly uses short to medium-term time charters | [Company release](https://www.sec.gov/Archives/edgar/data/0001318885/000091957426004412/p15030818-exh99_1.htm), 13 July 2026 |

Known weaknesses:

- **The companies were chosen today.** All four still exist, which can flatter the result. Eagle Bulk is left out because it merged into [Star Bulk](https://www.drybulkmagazine.com/shipping/15042024/star-bulk-completes-merger-with-eagle-bulk/) and stopped trading (April 2024, from the article's web address).
- **Takeover news.** Diana's bid for Genco was reported on [25 November 2025](https://splash247.com/diana-shipping-tables-buyout-offer-for-genco/), and its withdrawal on [17 August 2026](https://maritime-executive.com/article/diana-withdraws-offer-for-genco-as-sides-disagree-on-valuation). Both shares could have moved for reasons unrelated to freight. They stay in, because removing them now would be a choice made with hindsight.
- **Thin trading in BDRY.** Its last trade may be hours older than the shares' last trade, which could create false gaps. How often this happens is not confirmed.

## Rule

**Calendar.** The trading dates are all dates, from 22 March 2018 to 18 December 2026, on which at least one of the four shares has a close. Pass this sorted list to `expiryRows` in `engine/calendar.js`. Call the resulting expiry dates E(1), E(2) and so on. E(1) should be 20 April 2018.

**Signal.** At the close of each expiry E(k), from k = 2:

- Freight move F = BDRY at E(k) / BDRY at E(k-1) - 1.
- Share move S = the plain average of the same calculation for each of the four shares.
- The signal is on when **F is above 0 and S is 0 or below**. Otherwise it is off. Do not round before comparing.

Zero is used because it is the literal meaning of "rises while the shares do not", and leaves no threshold to tune.

**Entry.** Buy at the close of the first trading date after E(k), with equal money in each share. The signal needs the closing prices of E(k), so it cannot be traded at them.

**Exit.** Sell at the close of the first trading date after E(k+1). No stop, no early exit, no rebalancing in between.

**Holding period.** One expiry to the next, about one month. If the signal is on again at E(k+1), count a separate trade with full costs.

**Direction and size.** Buy only. No short sales, no borrowing. Every trade has the same size, and results are percentages of the money put in.

**Months tested.** The first signal date is 18 May 2018. The last is 16 October 2026, which is bought on 19 October and sold on 23 November. The 20 November signal cannot be tested, because its exit falls after the decision date. With no months excluded, that is 102 months.

**Month return.** For every tested month, signal on or off, work out the basket's return from the entry close to the exit close: the plain average of the shares' returns.

**Missing data.** A price is missing when the adjusted close is absent, empty, or zero or less.

| Missing | What to do |
|---|---|
| BDRY at E(k) or E(k-1) | Use its latest close from the three trading dates before. If there is none, leave the month out completely |
| A share at E(k) or E(k-1) | Leave that share out of both S and the month's basket. If fewer than three shares remain, leave the month out completely |
| A share on the entry date | Use its first close in the next five trading dates. If there is none, leave it out of the basket but keep S as it was |
| A share on the exit date | Use its first close in the next five trading dates, up to 18 December 2026. If there is none, use its last close before the exit date |

If no share can be bought, leave the month out. List every use of these rules in the result.

**On 18 December 2026.** Work out the signal for that date the same way and report on or off. It is not part of the test. If it is on, entry would be at the close of 21 December 2026, and that price may not be used here.

## Cost assumption

0.5% of the traded value to buy and 0.5% to sell, so **1.0 percentage point** is taken off the return of each signal trade. It is meant to cover the gap between bid and ask, fees and poor fills. It is a judgement: the real costs for these four shares are not confirmed.

Currency exchange costs and moves against the krone are not included. An option position would have different costs, which the analyst works out separately.

## Compared with

1. **Main comparison:** the same four shares in the tested months when the signal was off, without costs.
2. **Simply holding:** the average month return across all tested months, without costs.
3. **The same trade every month:** the average across all tested months, minus 1.0 percentage point each month.

Leaving costs out of the first two makes the test harder to pass, not easier.

## What would prove it wrong

**Main number:** the gap between signal months and other months, divided by its uncertainty.

`t = (A - B) / sqrt(a² / n + b² / m)`

- A = average return of the signal trades after the 1.0 point cost, a = their sample standard deviation, n = their number.
- B = average return of the other tested months without costs, b = their sample standard deviation, m = their number.
- Sample standard deviations divide by the number of months minus one.

**Pass mark: t of at least 2.0, from at least 12 signal trades.**

| Outcome | Verdict |
|---|---|
| 12 or more trades and t is 2.0 or higher | Passed |
| 12 or more trades and t is below 2.0 | Failed, the idea is dropped |
| Fewer than 12 trades | Not enough evidence. This is not a pass, and no position may rest on it |

With so few trades, only a large effect can pass. A fail means "no edge shown", not "no edge exists". The mark must not be lowered for that reason.

Background only, none of which can rescue a fail: A, B, n and m; the two other comparisons; the share of signal trades that gained; the worst trade; the result without the best trade; and the result for each company.

## What I already knew

From the README, section "What we know so far". Weekly data from January 2015 to 18 December 2026, unless stated:

- **Last month's freight move did not predict next month's shares.** This is the closest earlier finding and it counts against the idea. The new part here is the condition that the shares have not risen. The number behind that finding is not given.
- Oil, last month's winners and last year's winners did not predict next month's shares either.
- Freight and dry bulk shares move together in the same week. Adding the freight fund raises the explained share of weekly moves from 31% to 48% since March 2018. Months with a gap are therefore likely to be a minority, and trades may be few.
- Tankers and dry bulk have a correlation of 0.47 since 2019, which is a reason to test them apart.

These findings use the same years as this test, so **no part of the data is truly unseen**. Only paper trades after 18 December 2026 will be.

From general knowledge, not checked: shipping shares fell sharply in early 2020, and dry bulk freight and shares were strong in 2021. I have not seen a result for this rule, and did not search for one. I do not know how many signals there are, or whether it is on for 18 December 2026.

## Ideas tried so far

**1**, including this one. It is the first numbered idea in this repository.

The README also reports four earlier checks of whether something predicts next month's shares: freight, oil, last month's winners and last year's winners. None did. They were not numbered, and how many variants were run is not confirmed. Counting them, this is at least the fifth attempt on largely the same data, so a narrow pass deserves extra doubt.
