# Ideas tried

Every idea is listed here, also the ones that failed. How an idea moves through its folder is described in [docs/agents.md](../docs/agents.md).

| No. | Idea | Main number and pass mark | Trades | Outcome |
|---|---|---|---|---|
| 1 | [Buy dry bulk shares when the freight fund rose and they did not](001-freight-divergence/1-idea.md) | t = 1.03, needed 2.0 | 15, May 2018 to October 2026 | Dropped, no trade |
| 2 | Basket of tanker and dry bulk shares, scaled down when prices swing more | t = -1.85, needed 2.0. Return per unit of risk 0.24, against 0.35 for holding the basket | 202 months, March 2010 to December 2026 | Dropped |
| 3 | Hold each half of the basket only above its 210-day average | t = 1.53, needed 2.0. 0.62 against 0.35. Better from 2010 to 2017 (0.57 against -0.22), worse since 2018 (0.66 against 0.80) | 202 months, March 2010 to December 2026 | Not passed. One unchanged retest allowed, with delisted companies. It covers mostly the same years, so it is not a test on unseen data |
| 4 | Pairs of the closest companies, opened at 2 standard deviations | t = -0.09, needed 2.0. -0.3% a year. The worst single pair lost 81% of the value of one side | 330, 2010 to December 2026 | Dropped in this form |

Ideas 2 to 4 did not go through the agents and have no folder. Their rules were fixed before the first run on 22 December 2026. They use 12 companies that still exist and a cost of 0.3% of the value traded. For the pairs, borrowing costs 3% a year. At a cost of 0.6% the t-values are -1.98, 1.43 and -0.71. GOGL and EGLE were removed after the first run, because Yahoo Finance has reused those tickers. No conclusion changed. The code is not in this repository yet.

The README of the repository describes four earlier checks (freight, oil, last month's winners, last year's winners). None predicted next month's shares, and they were not numbered. Counting them, at least eight things have been tried on largely the same data.

**Tries so far: 8 on share prices, 0 on option prices.** The trend retest (issue 42) is number 9 and needs t = 2.77. The next new share idea is number 10 and needs t = 2.81. How tries are counted is in [docs/agents.md](../docs/agents.md#the-pass-mark). The mark was 2.0 when ideas 1 to 4 ran. The second run of ideas 2 to 4, without GOGL and EGLE, corrected wrong prices and is not counted again.

**Waiting, not run:** idea 5, [companies that issue few new shares](005-share-issuance/1-idea.md). It was ranked first of five in [the shortlist](shortlist.md).

Source of the figures: Yahoo Finance daily prices, up to 18 December 2026 for idea 1 and 22 December 2026 for ideas 2 to 4.

## Calendar luck of the trend rule

Background for idea 3, run once on 23 December 2026 after the check was written in issue 54. It could not make the idea pass and is not counted as a try.

| | t against the basket, per unit of risk |
|---|---|
| Average of 21 decision dates | -0.11, needed 1.96 |
| Lowest, middle and highest single date | -0.77, -0.22 and 0.59 |
| The expiry date itself | -0.17 |

16 of the 21 dates were negative. **The date hardly matters here: the trend rule shows no advantage on any of them.** The first test's t of 1.53 came from 2010 to 2017 (2.54, against -0.71 since 2018), and this run covers only the 119 full months from January 2017 to November 2026. It uses the eight basket shares, all of which still exist, a cost of 0.3% of each trade and Yahoo Finance prices up to 21 December 2026. A separate calculation with fractional shares also gave -0.11 for the average.

The retest in issue 42 stays as agreed, with its rule unchanged. It now also has to pass this check.

## About the trial with idea 1

This was the first run of the agents, for the expiry of 18 December 2026.

- **The tool locks were not active.** The session could not load the files in `.claude/agents/`, so general agents were told to follow them. The risk officer and the investment chief each opened files with a shell command before reading that they may not. The risk officer reported this itself. The lock on its shell is tested separately in `test/agents.test.js`, but has not been seen working inside a live agent.
- **The risk check was done twice.** The session started it before the historian's file had been saved. The risk officer noticed, and the first round is kept as `4-risk-round-1.md`.
- **The limit check could not run,** because issue 12 is not built.
- The rule was posted on issue 6 at 22:08 UTC on 22 December 2026, before the first run.

**Changed after the trial, 22 December 2026:** the risk officer no longer has a shell, so the lock on it was removed too. In a later session the other four agents loaded and the risk officer did not. After the lock was removed it appeared in two sessions, which points to the lock as the cause.

The risk officer was then started by name, with only its reading tools, and given a made-up spread: buy a call at $4.10, sell one at $1.15, $8 in fees, 9.92 NOK to the dollar. That is a maximum loss of $303, or 3,005.76 NOK. It worked out the same amount by hand and blocked the trade for being 5.76 NOK over the limit. One correct check does not show that it always calculates correctly.

## About the trial of the quant developer

The quant developer joined on 22 December 2026. For its trial it wrote idea 1 again in Python, from the idea file alone and without opening the earlier code or result. Run on the same prices, its code gave the same t of 1.026, the same 15 signal dates and the same 87 other months. This checks the developer, not the idea, which stays dropped. The trial code is not kept.

- A general agent followed the developer's file, because the session had not loaded the new agent yet. It had more tools than the role allows. The developer was started by name later that day, with only its listed tools.
- It asked about two things the idea file leaves out: a volume filter and the size of a position. The researcher now has to state the lowest daily volume.
- Nothing has run on QuantConnect.
