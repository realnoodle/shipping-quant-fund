# Defence: shipping companies that issue few new shares beat the rest of their segment

| | |
|---|---|
| Version | Before the test |
| Written by, on | The session that wrote the template, 23 December 2026, as its first use. Not yet by the analyst agent |
| Newest price used | None. No price or return was looked up for this file |
| Position defended | Assumed: 100,000 NOK in ten shares of 10,000 each, half tankers and half dry bulk, for as long as the rule holds them. It would **replace** the eight-share basket |
| Kind of strategy, and why this kind | Choosing between companies. The basket holds shipping without choosing, so this is the first test of whether we can choose. It adds no new market |

The rule is in [1-idea.md](1-idea.md). It has not been run.

## 1. In short

We would hold the shipping companies whose share count has grown least, and avoid those that keep selling new shares. It should pay because owners raise money and order ships in good years, and the investors who pay for that tend to lose. We count on about 2,000 NOK a year more than holding all the companies, on 100,000 NOK. A slump would cost about 36,000 NOK, almost the same as holding all of them, because this idea picks shares but does not protect them. It starts only after a pass, is reviewed at every monthly expiry, and has no loss stop in its rule. The weakest point is that even if it works, one year of results would look mostly like luck. We ask for the test. The free check of share counts has passed, at [about 95%](data-count.md) against a line of 80%. We do not ask for money.

## 2. For and against

| For | Evidence and label | What weakens it |
|---|---|---|
| Heavy issuers have trailed companies that buy back shares | 0.54 to 0.71% a month ([Fama and French, 2008](https://static1.squarespace.com/static/5e6033a4ea02d801f37e15bb/t/5f5a8e5bdaa905751ddf6c16/1599770204960/fama_french_dissecting_anomalies_JF.pdf), published) | Mostly the extreme fifth. We hold half against all, which earns much less |
| There is a reason for it in shipping | Heavy investment in dry bulk ships was followed by low returns on ships ([Greenwood and Hanson](https://www.nber.org/papers/w19246), published) | Ships, not shares |
| The effect may not have faded | It "has not weakened over time", 1975 to 2018 ([Huang and Ritter, 2022](https://cambridge.org/core/services/aop-cambridge-core/content/view/S0022109021000636), published) | US companies in general, not shipping |

| Against | Evidence and label | Our answer | Settled? |
|---|---|---|---|
| **We already know who did terribly.** The idea may only rediscover DryShips and its like | DryShips fell [99.9% in 2017](https://finance.yahoo.com/news/apos-why-dryships-inc-plunged-150000537.html) (published) | A background run leaves out companies with reverse splits. It shows the problem but cannot remove it | No |
| **The test is too weak to tell.** A true gain of 4% a year passes about 17% of the time | Simulated by the analyst, checked by the historian (modelled) | None. More companies would help | No |
| **Known effects shrink** | 58% smaller after publication, on average ([McLean and Pontiff, 2016](https://www.gwern.net/doc/economics/2016-mclean.pdf), published) | We count on 2% a year, not on the published size | Partly |
| **Share counts can be old.** Scorpio Bulkers looked like a low issuer in April 2020 and sold shares in June | Its count rose [55 to 65%](https://www.freightwaves.com/news/a-lost-decade-for-shipping-stocks) (published) | Counts may be at most 125 days old. That narrows the gap but does not close it | Partly |

## 3. Skill or luck?

| | Check | Answer | Holds? |
|---|---|---|---|
| 1 | Were the rule and its pass mark written down before the first run? | Yes, on 23 December 2026 ([issue 58](https://github.com/realnoodle/shipping-quant-fund/issues/58)). No run yet | Yes |
| 2 | Does it reach the mark, counting every idea tried? | Needs t = 2.81, as try number 10 | Not run yet |
| 3 | Does it hold on other dates around the expiry? | Needs an average t of 1.96 over 21 dates | Not run yet |
| 4 | Does it beat the simple alternative per unit of risk, after costs? | Not run yet | Not run yet |
| 5 | Is the average difference from the alternative still above zero without its three best months? The three months in which the idea beat the alternative by most are taken out of both sides | Not run yet | Not run yet |
| 6 | Is the average difference still above zero at twice the assumed cost, on both sides? | The rule already plans a run at 1.0%, twice the assumed 0.5%. It cannot change whether the idea passes, but it can stop the paper money | Not run yet |
| 7 | Are companies that disappeared included? | They are in the rule. QuantConnect must have their prices | Not run yet |
| 8 | Did the historian get the same main number separately? | Not run yet | Not run yet |
| 9 | How many independent bets are behind it? | At most 143 months. An assumed 12 to 25 companies that move closely together (average correlation 0.5) | - |
| 10 | How likely was a pass if the idea is worthless, and if it is true? | 0.2% if worthless, 3% for a true gain of 2% a year, 17% for 4%, 48% for 6% (modelled, with a slightly easier mark and more months than the real test) | - |
| 11 | What gain do we count on? | 2% a year above the alternative, after costs (assumed). Nothing has been measured. That is half of the 4% case | - |
| 12 | How long until paper trading could show it is wrong? | Decades. See below | - |

**Why one good year proves nothing.** The analyst's simulation implies that the yearly difference between this idea and holding all the companies swings by about 8 percentage points (one standard deviation). Against a gain of 2 points:

| True gain a year | Chance of trailing in a single year | Chance of trailing after ten years |
|---|---|---|
| 2% | 40% | 22% |
| 4% | 31% | 6% |

Worked out from the simulation with a normal distribution, so modelled. With a true gain of 4% it takes about 17 years before the average t reaches 2. Paper trading can therefore check our costs and discipline, but not this idea.

## 4. Tail risk

| | Position | Simple alternative | Label |
|---|---|---|---|
| Planned loss, by the owner's rule | -30,000 NOK | -30,000 NOK | 30% of 100,000 |
| Bad year: 1 in 20 is worse | about -49,000 NOK | about the same or slightly smaller | Modelled, see below |
| Average of the worst 2.5% of months | about -25,000 NOK | about the same or slightly smaller | Modelled, and too kind |
| Worst month and deepest fall in the test | Not run | Not run | Not run yet |
| Largest possible loss | -100,000 NOK | -100,000 NOK | Everything invested. No borrowing |

The modelled rows assume no gain at all, volatility of 50% a share and a correlation of 0.5, the middle of the analyst's simulation. Ten equal shares then swing by about 37% a year. In that model the middle year is about -7% and 1 year in 20 is better than +72%.

**The model makes disasters look too rare.** In it, a fall of 35% in one month comes about once in 1,900 months. Four dry bulk shares fell 34.8% in four weeks in 2020.

- **Can we lose more than planned? How?** Yes. The rule has no stop, and a share can open far below its last price. Twelve tanker and dry bulk shares fell more than 30% between two monthly expiries in 1.5% of 2,448 cases, and the worst single day was -41% ([README](../../README.md#paper-account-and-limits), tested, 2010 to December 2026, Yahoo Finance). Those companies all survived, so the true risk is higher.
- **What falls at the same time?** Nearly everything we own. The basket already uses 30,000 of the 37,500 NOK limit, so both at this size would plan to lose 60,000 NOK. That is not allowed.
- **Can we get out?** Probably within a day: each share must trade at least $2 million a day, and we hold 10,000 NOK. The price in a panic is not known.
- **What does the data not show?** The bust after 2008, because the test starts in 2012.

## 5. Scenarios

Everything in this table is **assumed or modelled, not measured**.

| | What happens | Position, NOK | Alternative, NOK | Share of account | Inside the limits? | Chance, and label |
|---|---|---|---|---|---|---|
| A | **Nothing.** Shares flat for a year, no edge. Only costs | -2,200 | -1,600 | -0.9% | Yes | Not known |
| B | **Works a little.** Shares flat for a year, with the gain from row 11 above | +400 | -1,600 | +0.2% | Yes | Not known |
| C | **Works in a good market.** Shares up 30% in a year, with the same gain | +30,400 | +28,400 | +12.2% | Yes | Not known |
| D | **Planned fall.** Every share falls 30% | -30,000 | -30,000 | -12.0% | Yes, if it replaces the basket | Not known for all at once |
| E | **Slump.** Every share falls 35% in a month and selling costs three times as much | -36,000 | -36,000 | -14.4% | Just inside 37,500 | Not known. Something similar happened in 2020 |
| F | **One company fails.** The largest holding goes to zero | -10,000 | -5,000 | -4.0% | **No,** over 7,500 for one position | Not known |
| G | **The idea is wrong.** Shares flat, and it trails the alternative by two standard deviations of a year's difference | -17,600 | -1,600 | -7.0% | Yes | About 1% if the true gain is 2% (modelled) |
| H | **The krone.** The dollar loses 10% against it, shares flat | -10,000 | -10,000 | -4.0% | Yes | Not known |
| I | **What takes us to the stop?** The fall that brings the account to 187,500 NOK | -62,500 | -62,500 | -25.0% | At the stop | Needs a fall of 62.5% |
| J | **A company we hold suddenly sells many new shares,** and its price falls 40% | -4,000 | -2,000 | -1.6% | Yes | Not known |

**The sums.** The alternative holds an assumed 20 companies at 5,000 NOK each. Costs are 0.5% of each trade: 500 to buy, 500 to sell, and an assumed 1,200 a year for monthly changes, or 600 for the alternative. That is for trading 20% and 10% of the value each month. B and C give the idea 2,000 more than the alternative after costs. E is 35,000 plus 1.5% of the remaining 65,000. G is the alternative's -1,600 minus two times 8% of 100,000. D, F, H, I and J are before costs.

**What the table says:** the idea earns or loses about what shipping does. In B it makes 2,000 NOK a year more than the alternative. That is less than the extra 5,000 NOK it loses if one holding fails, because it owns fewer companies. The gain is too small to matter in kroner at this size, so the reason to test it is to learn whether we can pick shares at all.

## 6. Start, length and stop

The left column is the rule in [1-idea.md](1-idea.md). In the right column, the points marked *proposed* are new, and nobody has reviewed them.

| | One trade | The whole strategy |
|---|---|---|
| **Starts when** | A company is in the lower half of its segment for share growth on a monthly expiry. We buy at the next trading day's close | The share-count check, the test, the 21 dates and the years kept aside have all been passed, and the risk officer and the investment chief agree. It needs no special market conditions |
| **Does not start when** | It trades below $2 million a day or under $1, or its share count is more than 125 days old | The basket is still held at full size, because the limits do not allow both |
| **Normal length** | One month at a time, renewed while it stays in the lower half. How long that lasts is not known | Decades before profit alone could judge it. See section 3 |
| **Longest length** | None. A company can stay for years | *Proposed:* defended again after 12 expiries |
| **Ends as planned** | A later expiry puts it in the upper half | No natural end |
| **Ends at a loss** | No stop, by the rule. The planned loss is 3,000 NOK for a holding of 10,000 | *Proposed:* review when it trails the alternative by more than 14,000 NOK in a year. That is two standard deviations below the 2,000 we count on |
| **Ends because the reason is gone** | Only at the next expiry, when a new share sale shows in the count | *Proposed:* stop when fewer than 80% of the companies have usable counts |
| **May start again when** | It is back in the lower half | Only as a new, numbered idea |

**Where the length comes from:** share growth is measured over a year, as the idea says, and the monthly review is the fund's own rhythm. No length was tried out.

**Before any money, four ways to end it:**

| Step | It ends if |
|---|---|
| Count of usable share counts | Fewer than 80% of company-months. **Passed on 23 December 2026** with [about 95%](data-count.md), 95% range about 85 to 99% |
| The one test | t below 2.81. No variants |
| 21 other dates | Average t below 1.96 |
| Years kept aside, from January 2024 | Average difference not above zero |

**What this table shows:** the rule says clearly when a holding starts and ends, but it did not say when the strategy should be given up once it runs. [1-idea.md](1-idea.md#position-if-it-ever-passes) now takes over the proposals above. The owner has not reviewed them.

## 7. Questions

| Asked by | Question | Answer | Open? |
|---|---|---|---|
| Author | Why spend a try on something with about a 14% chance of passing? | It has the best published support of the five ideas on [the shortlist](../shortlist.md). The price is that the next idea needs t = 2.84 instead of 2.81 | No |
| Author | If it passes, is it skill? | Pure chance would be unlikely, because a worthless idea passes about 0.2% of the time. But hindsight about the worst issuers could also produce a pass, and we cannot rule that out | Yes |
| Author | Why not just hold the basket? | Without a pass, that is exactly what we do | No |
