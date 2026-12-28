# Defence: holding eight shipping shares as the yardstick

| | |
|---|---|
| Version | Before the first purchase. There is no test to pass, because the basket claims no edge |
| Written by, on | The project's Claude session in the analyst's place, 23 December 2026. The historian agent worked on its own, see [the case against](3-objections.md) |
| Newest price used | 21 December 2026, Yahoo Finance. 24 December for scenarios K and L. **All past figures cover companies that still exist,** which makes them look better than they should |
| Rule changed since | On 23 December 2026 the owner answered the question in section 7: no more is bought of a share that has fallen. "First rule" below means a full reset to 12,500 NOK every month |
| Position defended | FRO, DHT, INSW, STNG, SBLK, GNK, SB and PANL, 12,500 NOK each, 100,000 NOK in all. Reviewed monthly from 15 January 2027 |
| Kind of strategy, and why this kind | Holding, without choosing. It is the measure for every other share idea, and it shows whether our costs and routines work |

The rule is in [1-idea.md](1-idea.md). Figures marked *tested* come from [basket_defence.py](../../scripts/basket_defence.py), which follows the paper account's own rule in kroner. The arguments against were written about the first rule. They are background, not a try.

## 1. In short

We hold eight shipping shares to learn what shipping gives without any skill. We count on no gain above a broad share index. The planned loss is 30,000 NOK, and in the past ten years it would have been enough in most years but not all. **The weakest point is a long slump.** From January 2015 to February 2016 the rule would have lost about 48,000 NOK with only seven of the shares. The first rule, which bought more of what had fallen, would have lost about 84,000. It starts on 15 January and has no end of its own. We ask for the paper trade.

## 2. For and against

| For | Evidence and label | What weakens it |
|---|---|---|
| Without it, no other idea can be judged | Every share idea is compared with holding the shares (reasoning) | A comparison on past prices needs no paper money |
| It tests our costs, record and routine with little to misunderstand | The assumed cost is 0.3% of each trade. No real quote is recorded yet (assumed) | It teaches nothing about skill |
| Holding shipping has paid | 28,500 NOK a year on 100,000 NOK, 120 months to December 2026 (tested). First rule 32,400 | Only surviving companies, chosen by their volume in 2026. The 95% range for the first rule is about 11,700 to 52,600 (historian) |

| Against | Evidence and label | Our answer | Settled? |
|---|---|---|---|
| "The planned loss of 30,000 NOK is not a tail estimate, and the ten-year record starts just after the slump that shows it." (historian) | The rule with seven shares was down 82,900 NOK on 10 February 2016. Without the buying-back the low was 50,200 (historian). Our own code gives 84,400 and 48,300 (tested) | True. The owner has stopped the buying after a fall. A long slump can still lose more than planned | Partly |
| **It can break the owner's limit by itself.** Buying more after a fall raises the planned loss | Opened at each of 108 expiries, the planned loss went over 37,500 NOK within a year in 17. The highest was 44,500 (tested) | The same decision. Without buying after a fall it never went over, and the highest was 33,600 (tested) | Yes |
| **It pays no more for its risk than a broad index** | Profit per unit of risk was 0.95, against 0.97 for the S&P 500, 120 months (tested) | It is a yardstick, not a recommendation to own shipping | Yes |
| **Companies that failed are missing** | Shareholders of General Maritime got nothing in 2012 ([PR Newswire](https://prnewswire.com/news-releases/general-maritime-announces-confirmation-of-plan-of-reorganization-150059345.html), published, found by the historian) | We can say it but not measure it | No |

## 3. Skill or luck?

Checks 2 to 6 do not apply, because the basket claims no edge ([How the agents work](../../docs/agents.md#the-defence)). Figures are shown as information. The alternative is the same money in the S&P 500 (the fund SPY), with the same dates and costs.

| | Check | Answer | Holds? |
|---|---|---|---|
| 1 | Were the rule and its pass mark written down before the first run? | The rule was in the README on 22 December 2026. The figures to report were listed before they were first worked out. What was added later is marked in the script. There is no pass mark | Yes |
| 2 | Does it reach the mark, counting every idea tried? | No mark. For information, the first rule had t = 0.27 against the index per unit of risk, 119 calendar months. That is no sign of an advantage | Does not apply |
| 3 | Does it hold on other dates around the expiry? | Not worked out | Does not apply |
| 4 | Does it beat the simple alternative per unit of risk, after costs? | 0.95 against 0.97. First rule 0.97 | Does not apply |
| 5 | Is the average difference from the alternative still above zero without its three best months? The three months in which the idea beat the alternative by most are taken out of both sides | Not worked out. Without its own three best months the basket made 21,700 NOK a year instead of 28,500 | Does not apply |
| 6 | Is the average difference still above zero at twice the assumed cost, on both sides? | Costs hardly matter: at twice the cost the first rule made 32,000 NOK a year instead of 32,400 | Does not apply |
| 7 | Are companies that disappeared included? | No. All eight still exist. This is a weakness of every past figure here | No, but it does not stop the basket |
| 8 | Did the historian get the same main number separately? | For the first rule, 32,130 NOK a year against 32,371, and a deepest fall of 57,393 against 57,874. For the new rule only the 2016 low: 50,200 against 48,300 | Yes |
| 9 | How many independent bets are behind it? | 120 months and eight companies in two groups that often fall together | - |
| 10 | How likely was a pass if the idea is worthless, and if it is true? | There is nothing to pass | - |
| 11 | What gain do we count on? | None above the index. Past gains were too good to plan with | - |
| 12 | How long until paper trading could show it is wrong? | It cannot be wrong about an edge. It can be wrong about costs, which twelve expiries will show | - |

## 4. Tail risk

Past figures: December 2016 to December 2026, eight surviving companies, in kroner.

| | Position | Simple alternative | Label |
|---|---|---|---|
| Planned loss, by the owner's rule | -30,000 NOK | -30,000 NOK | 30% of 100,000 |
| Bad year: 1 in 20 is worse | -24,200 NOK | +2,400 NOK | Tested, overlapping years. The basket's worst was -44,700, and 23% of years lost money. First rule -23,400 |
| Average of the worst 2.5% of months | -15,800 NOK | -13,400 NOK | Tested, only 3 of 120 months. First rule -17,600 |
| Worst month and deepest fall in the test | -17,000 and -56,200 NOK | -20,200 and -25,100 NOK | Tested. First rule -18,300 and -57,900 |
| Largest possible loss | About -100,000 NOK | -250,000 NOK | Everything invested, because no more goes into a share that has fallen. The alternative keeps buying back with the cash |

- **Can we lose more than planned? How?** Yes. Shares can fall more than 30%, and nothing is sold when they do. The first rule made this much worse, because it filled every position up again each month:

| Slump | Lowest point, first rule | Lowest point without buying after a fall | Label |
|---|---|---|---|
| January 2015 to February 2016, seven of the shares, 87,500 NOK | -84,400 NOK | -48,300 NOK | Tested |
| June 2008 to March 2009, the four shares that existed (FRO, DHT, SBLK, SB) | About -111 to -116% of the amount | About -72 to -74% (nothing sold or bought after the start) | Tested in dollars, Yahoo Finance, without costs. Two separate calculations, ours and the reviewer's, that treat dividends differently. Code not kept |

- **What falls at the same time?** All eight, and more so when fear rises. In the 33 weeks since December 2016 when the VIX rose more than 5 points, the basket fell 4.1% on average and fell in 27 (tested, 505 weeks). The basket is the only position, so nothing in the account offsets it. The 150,000 NOK in cash does not fall.
- **Can we get out?** Yes, as far as we know. We hold about 1,250 dollars of each. The price in a panic is not known.
- **What does the data not show?** Companies that went bankrupt. INSW before November 2016. In dollars the falls look worse, because the dollar rose against the krone in the 2020 crash. The first rule's worst month was -25.6% in dollars, to 20 March 2020. We cannot count on that help again.

## 5. Scenarios

D to L do not include costs, except E. Dividends are left out.

| | What happens | Position, NOK | Alternative, NOK | Share of account | Inside the limits? | Chance, and label |
|---|---|---|---|---|---|---|
| A | **Nothing.** Shares flat for a year, no edge. Only costs | -900 | -750 | -0.4% | Yes | Not known |
| B | **Works a little.** Shares flat for a year, with the gain from row 11 above | -900 | -750 | -0.4% | Yes | Same as A, because we count on no gain |
| C | **Works in a good market.** Shares up 30% in a year, with the same gain | +29,100 | +29,250 | +11.6% | Yes | A gain of about this size was the middle of the past years (tested) |
| D | **Planned fall.** Every share falls 30% | -30,000 | About -900 | -12.0% | Yes | Not known for all at once. One share between two expiries: 5 of 960 cases (tested) |
| E | **Slump.** Every share falls 35% in a month and selling costs three times as much | -35,600 | -20,200 | -14.2% | Just inside 37,500 | Not seen in ten years. In 2008 the four shares fell about half within a month (tested, dollars) |
| F | **One company fails.** The largest holding goes to zero | -12,500 | 0 | -5.0% | **No,** over 7,500 for one position | Not known |
| G | **The idea is wrong.** Shares flat, and it trails the alternative by two standard deviations of a year's difference | Does not apply | Does not apply | Does not apply | Does not apply | It makes no claim that could be wrong |
| H | **The krone.** The dollar loses 10% against it, shares flat | -10,000 | -10,000 | -4.0% | Yes | Not known |
| I | **What takes us to the stop?** The fall that brings the account to 187,500 NOK | -62,500 | -62,500 | -25.0% | At the stop | A fall of 62.5%. Opened at each of 108 past expiries, the account's lowest point within a year was 205,300 (tested) |
| J | **2015 again.** A slump of a year | -55,000 | +6,000 | -22.1% | **No,** past the 37,500 planned, but short of the stop | Happened once in the twelve years of prices we have (tested with seven shares, scaled to eight). First rule -96,000 |
| K | **The Strait of Hormuz reopens and tankers fall.** The four tankers fall 31% in a month, dry bulk flat | -15,500 | 0 | -6.2% | Yes | Not known. The size is the worst month of the four tankers, to 21 February 2020 (tested, dollars) |
| L | **The strait reopens and tankers rise.** The four tankers rise 41% in a month, dry bulk flat | +20,700 | 0 | +8.3% | Yes | Not known. The size is their best month, to 17 April 2020 (tested, dollars) |

**The sums.** A is 300 to buy, 300 to sell and 280 for a year of monthly changes, at 0.3% of each trade. The alternative is 300, 300 and 150. C adds 30,000 to A. The alternative in D is the average of the index in the basket's five worst months, and in E it is the index's own worst month, to 20 March 2020. E is 35,000 plus 0.9% of the remaining 65,000. J is -48,300 times 100,000 / 87,500, and the index over the same days, to 10 February 2016.

K is 30.9% and L is 41.3% of the 50,000 NOK in tankers. Both months come from the 120 between expiries from December 2016 to December 2026, equal weights, Yahoo Finance prices. The table assumes that dry bulk and the index are flat. In the real months both moved:

| Month | Tankers | Dry bulk | Whole basket, NOK | S&P 500 |
|---|---|---|---|---|
| K, 17 January to 21 February 2020 | -30.9% | -13.2% | **About -22,000,** still inside 37,500 | +0.5% |
| L, 20 March to 17 April 2020 | +41.3% | +18.2% | About +29,700 | +25.3% |

**Why K and L were added, 28 December 2026.** A to J were fixed earlier and are unchanged. Recorded ships through Hormuz averaged 79 a day from 1 to 27 February 2026, then fell to 20 on 1 March and 4 the day after. Apart from a partial reopening in June, they have stayed low since (IMF PortWatch, all ship types, newest count 13 December 2026). A Kpler analyst told [Reuters on 22 December](https://boereport.com/2026/12/22/supertanker-rates-likely-to-stay-elevated-after-soaring-in-2026/) that war risk, not the number of ships, set tanker rates in 2026. PortWatch misses ships that switch off their tracking, and the same article says Gulf oil exports are back near their level before the war, so a reopening may change less than the counts suggest. It could still move half the basket at once, and we do not know which way:

- **Down:** the war premium in freight rates disappears. BIMCO expects rates for crude tankers to weaken in 2027 "as risk premiums dissipate" if the strait opens, and to fall in both years if it stays closed. The crude fleet grows 13.1% from the end of 2026 to the end of 2028 ([S&P Global, 26 November 2026](https://www.spglobal.com/energy/en/news-research/latest-news/refined-products/112626-tanker-rates-face-two-year-decline-regardless-of-middle-east-conflict-bimco)). A fall back to the prices of 27 February 2026, the last close before the stop, would be 19.5% for the tankers, about 9,800 NOK (tested, dollars, prices to 24 December 2026). K is harsher. Dry bulk would fall 8.5% on the same measure, about 4,200 NOK more, which K leaves out.
- **Up:** more oil to carry. In the same article BIMCO expects demand for crude tankers to grow 10 to 12% in 2027 if the strait opens, against 2.5 to 4.5% if it stays closed. It still expects lower rates, so this supports the shares less than it may seem. DNB Carnegie wrote on [27 May 2026](https://www.dnb.no/dnbnyheter/no/bors-og-marked/dnb-carnegies-syn-pa-mpc-cont--ships--dof-group-og-frontline) that Frontline would be among the best placed.

**The one partial reopening so far moved the shares little.** Recorded ships rose from 8 on 17 June 2026 to 51 on 24 June, were mostly between 16 and 30 until 8 July, and then fell back. From the close on 16 June the four tankers were up 3.9% by 24 June, down 6.1% by 26 June and unchanged by 8 July. Dry bulk was down 0.6%, down 5.4% and up 0.3% (tested, dollars, dividends included, Yahoo Finance). It is one case, partial and short, so it proves nothing.

The months behind K and L had other causes, so they show how far these shares can move, not what a reopening would do. Neither is a forecast or a reason to trade.

**What the table says:** a single bad month stays within the limits. A slump of a year like 2015 does not, even without buying after a fall, though it stops short of the review. J decides, not D. A reopened strait stays inside the limits at the size in K, also if dry bulk falls with the tankers as it did in that month.

## 6. Start, length and stop

| | One trade | The whole strategy |
|---|---|---|
| **Starts when** | Decided at the close on 15 January 2027, bought at the close on 19 January, because 18 January is a US holiday | 15 January 2027, as planned. The first purchase buys nothing back, so the owner's rule from section 7 first matters at the expiry of 19 February 2027 |
| **Does not start when** | A share or the krone rate has no price that day | The daily check reports a problem that nobody has explained |
| **Normal length** | One month at a time, renewed without end | Twelve expiries, as in the README |
| **Longest length** | None. A share is held for as long as the basket is | Defended again after twelve expiries, in January 2028 (proposed, not reviewed) |
| **Ends as planned** | It has no natural end | Shipping is no longer what the fund studies |
| **Ends at a loss** | No stop on one share. The planned loss is 3,750 NOK each | Stop and review at 187,500 NOK. Not everything is sold, and nothing more is bought until the review is done, see "At the stop" below |
| **Ends because the reason is gone** | The company leaves shipping, merges or is delisted. What replaces it is not written down | An idea has passed its test and needs the room in the limits |
| **May start again when** | Not written down | After a review, by the owner's decision |

**Where the length comes from:** the monthly review is the fund's rhythm. No other length was compared.

**One gap is left:** what replaces a company that disappears. It has to be settled before it happens.

### At the stop

On 23 December 2026 the owner said three things about this: do not close everything at 187,500 NOK, evaluate buying more of the shares that fell most, and close positions on margin that could add to the swings, opposite hedges among them. The steps below are our reading. Not buying before the review, and the check of each company, are our additions, and the owner can change them.

1. **Close margin positions that add risk first.** Here we differ from the owner on one point: we would keep a hedge that gains when shares fall. Closing it in a slump leaves the shares unprotected, just when it is working. The basket has no margin positions today.
2. **Sell nothing because of the stop, and buy nothing.** The code does this by itself, also if the account recovers. Purchases still waiting for a price are dropped. The monthly trim goes on: a position worth more than 12,500 NOK is still cut back to that. The daily check reports the stop until the review is recorded in the code.
3. **Review each company:** has it enough cash, and low enough debt, to last through the slump? If not, sell it.
4. **Buying more at a lower price is one of the choices in the review, never automatic.** The loss is then past the 37,500 NOK limit, so the owner approves the amount.

What happened after shares like ours had already halved, in dollars with dividends:

| Fall counted from | Reached | Fall by then | New money fell further | New money after 12 months | Shares |
|---|---|---|---|---|---|
| 23 June 2008 | 22 October 2008 | -63% | -31% | +18% | FRO, DHT, SBLK, SB |
| 1 April 2010 | 20 July 2012 | -63% | -37% | -29% | the same four |
| 20 January 2015 | 11 January 2016 | -54% | -18% | +60% | all but INSW |

Three cases, all on companies that survived, so they decide nothing. The first two are the first day the group was 62.5% below its start, the third is the day the first rule reached the stop. The start matters: counted from 28 October 2010, the second case is reached on 13 December 2011, and new money then lost 38%. Months are calendar months, and the further fall is the lowest close within them. New money is split equally between the shares. Yahoo Finance prices, without costs. Separate calculation, code not kept.

## 7. Questions

| Asked by | Question | Answer | Open? |
|---|---|---|---|
| Author | Should the basket keep buying more of a share that has fallen below what we paid? | **The owner chose no on 23 December 2026.** In the past ten years that would have cost about 3,800 NOK a year in profit (28,500 instead of 32,400), and the deepest fall was hardly smaller (56,200 instead of 57,900). In the 2015 to 2016 slump the lowest point would have been -48,300 instead of -84,400 (tested). "No" was proposed after seeing that one slump | No |
| Reviewer | Is it still the same yardstick after that decision? | No. The tests of ideas keep the basket that is reset every month, because their rules say so. The paper basket is now a separate, more careful version, and the two must not be mixed when results are compared | No |
| Author | Would it be enough to skip only the purchases that break the 37,500 limit? | Hardly. The lowest point in 2016 would still have been -76,900 (tested) | No |
| Author | Why put paper money in something with no edge? | To have a running measure and to learn our real costs. Nothing is lost but pretend money, but the same rule with real money would need a better reason | No |
