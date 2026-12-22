# Case against: Buy dry bulk shares for one month when the dry bulk freight fund rose over the past month and the shares did not

## Strongest objection

**The evidence does not show that the freight signal adds anything beyond "buy after the shares have fallen".** (calculated)

The idea says rising freight is the information the share market missed. If so, shares that fell while freight rose should clearly beat shares that fell while freight also fell. I split all 102 tested months four ways, before costs:

| Past month | Months | Average next month | Median next month |
|---|---|---|---|
| **Freight up, shares flat or down (the signal)** | 15 | 6.99% | 6.86% |
| Freight flat or down, shares flat or down | 32 | 2.86% | 3.02% |
| Freight up, shares up | 37 | 0.94% | 1.72% |
| Freight flat or down, shares up | 18 | -2.50% | -4.18% |

- Among the 47 months when the shares had not risen, the freight condition adds 4.13 points, with an uncertainty of 5.41 points (t = 0.76). That is indistinguishable from luck.
- In those 47 months, the correlation between the size of the freight move and the next month's return is 0.04. Across all 102 months it is also 0.04. A bigger freight move did not mean a bigger gain.
- "Shares not up" against "shares up", ignoring freight, gives a gap of 4.38 points and t = 1.59. That also falls short of 2.0, and I found it after seeing the data, so it is not a new idea to trade.

The result file compares the signal only with all other months, so it does not show this. The failed verdict stands, and the freight explanation has no separate support either.

## Main number, recomputed

**We agree: t = 1.03 (1.026), a fail against the 2.0 mark.** (calculated)

I wrote my own code, including the expiry calendar, and did not run the analyst's.

| | Mine | Analyst's |
|---|---|---|
| Signal months after 1.0 point of costs | 5.99% (15 trades) | 5.99% (15) |
| Other months, no costs | 0.93% (87 months) | 0.93% (87) |
| Uncertainty | 4.93 points | 4.93 points |
| t after costs | 1.03 | 1.03 |
| t before costs | 1.23 | 1.23 |

All 15 signal dates and their returns match. I also downloaded the five price series again on 22 December 2026, with prices up to 18 December 2026. They match the saved files to within 0.0001%. Both copies come from Yahoo Finance, so this confirms the arithmetic and the download, not Yahoo's prices.

## Other objections

1. **Two trades make the whole result. (calculated)** Without April 2021 (+47.51%), t is 0.51. Without June 2019 (+38.60%) as well, the signal average falls to 0.44% after costs, below the 0.93% of other months, and t is -0.14. Removing only the best trades is one-sided: without the two worst trades instead, t is 1.99. The honest reading is that 15 trades cannot settle it.

2. **The result depends on the exact day of the month. (calculated)** I moved the whole monthly calendar by one to five trading days each way and kept the rest of the rule.

   | Shift in trading days | -5 | -4 | -3 | -2 | -1 | 0 | +1 | +2 | +3 | +4 | +5 |
   |---|---|---|---|---|---|---|---|---|---|---|---|
   | t | 2.14 | 1.53 | -0.38 | -0.30 | -0.12 | **1.03** | 1.15 | -0.17 | -0.10 | -1.89 | -0.54 |

   Seven of the 11 calendars give a negative t. A real one-month effect should not vanish when the calendar moves by one day. The 2.14 at -5 is one of 11 tries and must not be used to revive the idea.

3. **Part of the gain was the general market. (calculated)** The S&P 500 fund SPY gained 3.31% on average during the 15 trades. Measured as return above SPY, the signal earned 2.68% after costs against 0.03% in other months, and t falls to 0.53. Against the small-company fund IWM, t is 0.65.

4. **The company list leaves out more than the idea admits. (sourced and calculated)** The idea names only Eagle Bulk as missing. Golden Ocean, a pure dry bulk company with 89 ships, was also listed on Nasdaq until [19 August 2025](https://www.maritime-executive.com/article/merger-of-golden-ocean-into-cmb-tech-approved-and-set-to-close), and the idea does not mention it. I could not test either one: Yahoo now returns unrelated funds under GOGL and EGLE. As a partial check I used four other shipping companies that still trade: PANL, SHIP, EDRY and GLBS. That they are mainly dry bulk is from memory.
   - Adding all four to the basket gives t = 0.88 (17 signals).
   - Using only those four gives t = 0.63 (21 signals).
   - All four are survivors too, so this does not remove the bias.

5. **The test could detect only a very large effect. (calculated)** The gap had to be about 9.9 points a month to pass. If the true gap were the measured 5.05 points, with the same spread and signal frequency, about 57 signal trades would be needed for t to reach 2.0. At 15 trades in eight and a half years, that is roughly 32 years of data in total. This idea cannot be settled by waiting.

6. **Early signals rest on a fund that barely traded. (calculated)** BDRY volume was zero on two signal dates (17 August and 21 December 2018), as the analyst says. It was also only 300 shares on 20 July 2018 and 1,500 on 21 June 2019. The June 2019 signal produced the second-best trade. Dropping the two zero-volume trades leaves t at 1.02, so this did not decide the verdict.

7. **Payouts are missing from the Diana prices. (sourced and calculated)** The analyst left this unchecked. Neither payout below appears in the Yahoo dividend list used.
   - Diana gave holders one OceanPal share for every 10 Diana shares, completed on [29 November 2021](https://www.sec.gov/Archives/edgar/data/1318885/000091957421007277/d9072076_6k.htm).
   - It gave one warrant for every five shares, with a record date of [6 December 2023](https://www.sec.gov/Archives/edgar/data/1318885/000091957423006732/d10906444_6-k.htm).

   Both record or completion dates fall in months when the signal was off. The comparison months are therefore probably slightly understated, which flatters the signal. I did not value the payouts.

8. **Costs may be too low for two of the four shares. (calculated)** The lowest entry prices were $1.20 for SB and $1.23 for DSX, where a one-cent price step alone is about 0.8%. At their median entry prices, near $3, it is about 0.3%. Actual bid-ask gaps were not available to me. Costs did not decide the verdict.

9. **Some signals are barely signals. (calculated)** In June 2025 the shares were down 0.06%, and in July 2026 down 0.32%. Those trades gained 9.10% and 19.70% before costs. Requiring a fall of at least 0.5% leaves 13 trades and t = 0.65.

**Evidence that cuts the other way. (calculated)** I shuffled the 102 monthly returns 50,000 times. A gap at least as large as the measured one, after costs, appeared in 5.9% of shuffles. That looks stronger than t = 1.03, but the shuffle assumes signal months are no more volatile than others, and they were (18.36% against 12.43%). It does not replace the pass mark set in advance.

**Use of future data:** none found. The signal uses closes up to the expiry, and entry is at the next trading day's close.

**Overlapping trades:** none found. Two pairs run back to back (July and August 2018, May and June 2019), sold and rebought on the same day.

**A rule chosen because its outcome was known:** none found. The idea was committed to git at 22:08:47 on 22 December 2026, before the saved price files were written. That fits the claim but cannot prove it, and the README had already examined the same years.

**My own extra tries:** the splits, calendar shifts, company lists and exclusions above are more than 20 looks at the same data. They are for criticism only. None is a tested idea.

## Worst past period

**Worst for this rule: 18 October to 22 November 2021. (calculated)** The signal was on because BDRY had risen 14.87% while the shares had fallen 8.91%. The basket then lost 21.82% before costs. BDRY fell 33.25% over the same dates, while SPY rose 4.56%. All four shares lost between 16.6% and 26.2%.

The shares were right and freight was late, which is the opposite of the idea's story. The Baltic Dry Index, the main measure of dry bulk freight rates, had already peaked at [5,650 on 7 October and was down to 3,187 by 2 November](https://www.grainews.ca/daily/baltic-dry-index-drops-to-three-month-lows). Falling Chinese demand was the main reason given. The signal bought after that peak because a monthly comparison still showed freight as up.

**It happened again: 18 November to 23 December 2024. (calculated)** The signal was on, the basket lost 17.94% before costs, BDRY fell 21.78% and SPY rose 1.45%. In both cases a hedge with the general US market would not have helped.

**Worst month for simply holding these shares: 24 February to 23 March 2020, -34.8%. (calculated)** The signal was off because freight had already fallen 25.6%. The rule avoided it, but one month does not show that it would avoid the next one.

**The period the test cannot see. (sourced and from memory)** BDRY started in March 2018, so the 2014 to 2016 dry bulk collapse is missing. The Baltic Dry Index fell to [297 on 5 February 2016](https://www.freightwaves.com/news/baltic-dry-index-falls-below-300-for-first-time). From memory: Genco went through bankruptcy in 2014, and several dry bulk companies sold new shares at very low prices. Buying fallen shares on a short freight bounce would be most dangerous in such a period, and the test has nothing to say about it.

## What would answer me

- **Nothing here reopens this idea.** It failed its own mark, and none of my checks may be used to rescue it.
- **To support the freight story,** a new numbered idea would have to compare freight up with freight down only among months when the shares had fallen, with the rule and pass mark fixed first.
- **To give it enough trades,** it would need freight contract or Baltic Exchange data from before 2018, covering 2008 to 2016. Whether the fund can get that data is not confirmed.
- **To remove the survivor problem,** it would need full price histories, including delisting, for Golden Ocean, Eagle Bulk and the companies that failed.
- **To show it is not just the market,** the gap would have to hold after subtracting a broad share index.
- **To show it is not an accident of the date,** the result would have to keep its sign when the calendar moves by a few days.
