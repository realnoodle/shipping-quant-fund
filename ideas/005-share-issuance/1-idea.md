# Shipping companies that issue few new shares beat the rest of their segment

Written on 23 December 2026. **Not run. No share price or return was looked at while writing it.** It is try number 10, with a pass mark of t = 2.81. The owner has not reviewed the choices below.

## The claim

Inside tankers, and inside dry bulk, the half of the companies whose share count grew least over the past year does better than holding all of them.

**Who loses the money:** investors who pay for new ships in good years, and holders who are diluted when shares are sold below what the ships are worth. Owners order ships when freight rates are high. The new ships arrive later and push rates down. A company that keeps issuing shares is often on the wrong side of that cycle, or needs the money to survive.

| Published evidence | What it says | Weakness for us |
|---|---|---|
| [Fama and French, 2008](https://static1.squarespace.com/static/5e6033a4ea02d801f37e15bb/t/5f5a8e5bdaa905751ddf6c16/1599770204960/fama_french_dissecting_anomalies_JF.pdf) | The largest issuers trailed companies that bought back shares by 0.54 to 0.71% a month, in small and large companies alike | Mostly the extreme fifth of issuers. We hold half against all, which earns much less |
| [Huang and Ritter, 2022](https://cambridge.org/core/services/aop-cambridge-core/content/view/S0022109021000636) | Companies that issue often do poorly afterwards, and this "has not weakened over time" (1975 to 2018) | US companies in general, not shipping |
| [Greenwood and Hanson](https://www.nber.org/papers/w19246) | Heavy investment in dry bulk ships was followed by low returns on ships | Ships, not shares |
| [McLean and Pontiff, 2016](https://www.gwern.net/doc/economics/2016-mclean.pdf) | **Against:** published effects were 58% smaller after publication, on average | |

The pages were read through a tool that extracts answers, not in full.

## The rule

**Companies.** The list in [docs/option-companies.md](../../docs/option-companies.md) for that calendar year, including those that later merged or were delisted. SFL is left out, because the list does not give it a segment. Segments:

- Tankers: FRO, STNG, DHT, TNK, INSW, NAT, TRMD, TNP, ASC, HAFN, ECO, OSG, DSSI, GNRT, NNA, EURN, CPLP, NAP, PSHG, TORO, IMPP, PXS, RBNE, RUBI, BHO
- Dry bulk: SBLK, GNK, GOGL, EGLE, SB, DSX, PANL, DRYS, BALT, EXM, PRGN, FREE, TOPS, SHIP, GLBS, SALT, NM, NMM, NEWL, GRIN, CTRM, OP, EDRY, USEA, HSHP, CISS, ICON, CMDB, NCT

TOPS and GOGL may have belonged to the other segment in some years (from memory). Settle this from their annual reports before the run, never after.

**Eligible on the decision day** if all four hold:

1. The median value traded over the last 63 trading days, including the decision day, is at least $2 million a day (close times volume, neither adjusted). All 63 days must exist.
2. The unadjusted close is at least $1.
3. A share count dated no more than 125 days before the decision day has been filed, and one dated 9 to 15 months before that count.
4. After a bankruptcy plan takes effect, the company has filed an annual report for a year that ended after that date.

**Signal.** Growth = ln(newest count / earlier count) × 365 / days between the two dates.

- Counts are common shares outstanding, from any SEC filing made before the decision day. Use the day it was filed to decide whether we could know it. Its own date decides its age.
- The newest count is the one with the latest date. The earlier count is the one closest to 12 months before it.
- Both are adjusted for splits, reverse splits included.
- Shares issued in a merger count as issued. This is the published convention, and it was not chosen by looking at what followed any merger.

**Hold.** At the close of each monthly expiry (`fund/expiry.py`), pick the floor(n/2) eligible companies with the lowest growth in each segment. Ties go to the higher median value traded. If n is below 4, hold all of them. If n is 0, that half stays in cash without interest.

**Trade.** At the next trading day's close. Half the money in each segment, equal weights inside it, reset every month. Long only, no stop.

**Missing prices.** Without a price on the trade day, use the first close in the next five trading days, otherwise do not trade. A share that stops trading is sold at its last exchange close, and the money waits in cash until the next trade.

**Cost.** 0.5% of everything bought or sold, for fees, the gap between bid and ask, and currency. That is above the usual 0.3%, because the list has smaller companies. It is a judgement.

**Compared with.** All eligible companies, with the same halves, weights, dates and costs.

## What decides

| | |
|---|---|
| Main number | t of the monthly differences in profit per unit of risk, worked out as in `t_value` in `fund/calendar_luck.py` |
| Pass mark | **t of at least 2.81** (k = 10), from at least 100 months |
| Main period | Decisions from January 2012 to December 2023, at most 144 months. Leave out months when both segments have fewer than 4 eligible companies |
| Kept aside | Decisions from January 2024 to November 2026. Opened once, only after a pass. The average difference must be above zero. Other ideas have used these years, so they are not truly unseen |
| Calendar luck check | Also needed after a pass, t of at least 1.96 |

Anything else is a fail, and the idea is dropped.

**Reported beside it as background, which cannot rescue a fail:** 2012 to 2016, 2017 to 2020 and 2021 to 2023 separately; without companies that did a reverse split; costs of 0.3% and 1.0%; and the number of eligible companies by month and segment.

## How likely is a pass?

**Not very. The analyst guesses about 14%.** Shipping has few companies, and their prices swing a lot. In simulated returns:

| True gain a year over holding all | Chance of passing |
|---|---|
| 0% | 0.2% |
| 2% | 3% |
| 4% | 17% |
| 6% | 48% |
| 8% | 82% |

The simulation has 165 months, a mark of 2.77, 12 to 25 companies, volatility of 45 to 55% and an average correlation of 0.5. The real test has fewer months and a higher mark, so the true chances are a little lower. A second simulation by the historian gave 16.9% where the analyst got 17.4%, and 14% for a 4% gain over 144 months at 2.84.

- **A fail would mean "not shown", not "does not exist".**
- **A pass would overstate the gain.** Cut it before setting any position size.

## The best objections

1. **Hindsight.** We already know that the serial issuers did terribly. DryShips fell [99.9% in 2017](https://finance.yahoo.com/news/apos-why-dryships-inc-plunged-150000537.html). A pass could simply rediscover them. This cannot be fixed, only shown, by the background result without reverse splits.
2. **Old share counts.** Scorpio Bulkers' report of April 2020 shows 1.8% growth. In June 2020 it sold shares that raised the count by [55 to 65%](https://www.freightwaves.com/news/a-lost-decade-for-shipping-stocks), as an analyst put it. A rule that reads only annual reports would have called it a low issuer until 2021. This is why counts may be at most 125 days old.
3. **Volume rises during share sales,** which can let a serial issuer through the volume filter just then.

## Before the run

1. **Count first, without prices.** For each company and month, is there a share count that is at most 125 days old? **Stop if fewer than 80% of company-months have one.** The 80% is a judgement. This uses no try.
2. QuantConnect is available, and has the merged and delisted companies. Report every company without prices.
3. The trend retest (issue 42) has run, or the owner decides to skip it.
4. The segments of TOPS and GOGL are settled.

**What we know about the data:** the SEC's free [financial statement data sets](https://www.sec.gov/data-research/sec-markets-data/financial-statement-data-sets) were opened for two of 63 quarters, the second quarters of 2013 and 2020. Of 24 annual reports from tanker and dry bulk companies, amended ones included, 21 had tagged share counts. Globus, Grindrod and Euronav did not. Counts between annual reports were not checked, and foreign companies often do not tag them, so some must be read from the filings.

## Position, if it ever passes

Shares only, inside the README's limits. The risk officer has not looked at it, because there is no position. Capping its losses with puts is a separate idea, see [the shortlist](../shortlist.md).
