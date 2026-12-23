# Defence: holding eight shipping shares as the yardstick

| | |
|---|---|
| Version | Before the first purchase. There is no test to pass, because the basket claims no edge |
| Written by, on | The project's Claude session in the analyst's place, 23 December 2026. The historian agent worked on its own, see [the case against](3-objections.md) |
| Newest price used | 21 December 2026, Yahoo Finance. **All past figures cover companies that still exist,** which makes them look better than they should |
| Position defended | FRO, DHT, INSW, STNG, SBLK, GNK, SB and PANL, 12,500 NOK each, 100,000 NOK in all. Reviewed monthly from 15 January 2027 |
| Kind of strategy, and why this kind | Holding, without choosing. It is the measure for every other share idea, and it shows whether our costs and routines work |

The rule is in [1-idea.md](1-idea.md). Figures marked *tested* come from [basket_defence.py](../../scripts/basket_defence.py), which follows the paper account's own rule in kroner. They are background, not a try.

## 1. In short

We hold eight shipping shares to learn what shipping gives without any skill. We count on no gain above a broad share index. The planned loss is 30,000 NOK, and in the past ten years it would have been enough in most years but not all. **The weakest point is the monthly buying-back:** each month we buy more of what has fallen, so in a long slump the loss grows far past the plan. From January 2015 to February 2016 the same rule lost about 84,000 NOK with only seven of the shares. It starts on 15 January and has no end of its own. We ask for the paper trade, and for the owner to decide by 19 February whether to keep buying back after a fall.

## 2. For and against

| For | Evidence and label | What weakens it |
|---|---|---|
| Without it, no other idea can be judged | Every share idea is compared with holding the shares (reasoning) | A comparison on past prices needs no paper money |
| It tests our costs, record and routine with little to misunderstand | The assumed cost is 0.3% of each trade. No real quote is recorded yet (assumed) | It teaches nothing about skill |
| Holding shipping has paid | 32,400 NOK a year on 100,000 NOK, 120 months to December 2026 (tested) | Only surviving companies, chosen by their volume in 2026. The 95% range is about 11,700 to 52,600 (historian) |

| Against | Evidence and label | Our answer | Settled? |
|---|---|---|---|
| "The planned loss of 30,000 NOK is not a tail estimate, and the ten-year record starts just after the slump that shows it." (historian) | The rule with seven shares was down 82,900 NOK on 10 February 2016. Without the buying-back the low was 50,200 (historian). Our own code gives 84,400 and 48,200 (tested) | True. The rule needs a decision from the owner, see section 7 | No |
| **It can break the owner's limit by itself.** Buying more after a fall raises the planned loss | Opened at each of 108 expiries, the planned loss went over 37,500 NOK within a year in 17. The highest was 44,500 (tested) | Same decision | No |
| **It pays no more for its risk than a broad index** | Profit per unit of risk was 0.97 for both the basket and the S&P 500, 120 months (tested) | It is a yardstick, not a recommendation to own shipping | Yes |
| **Companies that failed are missing** | Shareholders of General Maritime got nothing in 2012 ([PR Newswire](https://prnewswire.com/news-releases/general-maritime-announces-confirmation-of-plan-of-reorganization-150059345.html), published, found by the historian) | We can say it but not measure it | No |

## 3. Skill or luck?

Checks 2 to 6 do not apply, because the basket claims no edge ([How the agents work](../../docs/agents.md#the-defence)). Figures are shown as information. The alternative is the same money in the S&P 500 (the fund SPY), with the same dates and costs.

| | Check | Answer | Holds? |
|---|---|---|---|
| 1 | Were the rule and its pass mark written down before the first run? | The rule was in the README on 22 December 2026. The figures to report were listed before they were first worked out. What was added later is marked in the script. There is no pass mark | Yes |
| 2 | Does it reach the mark, counting every idea tried? | No mark. For information, t = 0.27 against the index per unit of risk, 119 calendar months. That is no sign of an advantage | Does not apply |
| 3 | Does it hold on other dates around the expiry? | Not worked out | Does not apply |
| 4 | Does it beat the simple alternative per unit of risk, after costs? | 0.97 against 0.97 | Does not apply |
| 5 | Is the average difference from the alternative still above zero without its three best months? The three months in which the idea beat the alternative by most are taken out of both sides | Not worked out. Without its own three best months the basket made 24,800 NOK a year instead of 32,400 | Does not apply |
| 6 | Is the average difference still above zero at twice the assumed cost, on both sides? | Costs hardly matter: 32,000 NOK a year at twice the cost | Does not apply |
| 7 | Are companies that disappeared included? | No. All eight still exist. This is a weakness of every past figure here | No, but it does not stop the basket |
| 8 | Did the historian get the same main number separately? | 32,130 NOK a year against 32,371, and a deepest fall of 57,393 against 57,874 | Yes |
| 9 | How many independent bets are behind it? | 120 months and eight companies in two groups that often fall together | - |
| 10 | How likely was a pass if the idea is worthless, and if it is true? | There is nothing to pass | - |
| 11 | What gain do we count on? | None above the index. Past gains were too good to plan with | - |
| 12 | How long until paper trading could show it is wrong? | It cannot be wrong about an edge. It can be wrong about costs, which twelve expiries will show | - |

## 4. Tail risk

Past figures: December 2016 to December 2026, eight surviving companies, in kroner.

| | Position | Simple alternative | Label |
|---|---|---|---|
| Planned loss, by the owner's rule | -30,000 NOK | -30,000 NOK | 30% of 100,000 |
| Bad year: 1 in 20 is worse | -23,400 NOK | +2,400 NOK | Tested, overlapping years. The basket's worst was -46,300, and 20% of years lost money |
| Average of the worst 2.5% of months | -17,600 NOK | -13,400 NOK | Tested, only 3 of 120 months |
| Worst month and deepest fall in the test | -18,300 and -57,900 NOK | -20,200 and -25,100 NOK | Tested. The basket's deepest fall ran from May 2024 to April 2025 |
| Largest possible loss | -250,000 NOK | -250,000 NOK | The whole account, because both keep buying back with the cash. The stop and review at 187,500 NOK is meant to end it long before |

- **Can we lose more than planned? How?** Yes. The planned loss assumes one fall. The rule buys back to 12,500 NOK a share every month, so the next fall takes a full amount again.

| Slump | Lowest point with buying back | Lowest point without buying after a fall | Label |
|---|---|---|---|
| January 2015 to February 2016, seven of the shares, 87,500 NOK | -84,400 NOK | -48,200 NOK | Tested |
| June 2008 to March 2009, the four shares that existed (FRO, DHT, SBLK, SB) | About -111 to -116% of the amount | About -72 to -74% (nothing sold or bought after the start) | Tested in dollars, Yahoo Finance, without costs. Two separate calculations, ours and the reviewer's, that treat dividends differently. Code not kept |

- **What falls at the same time?** All eight. The basket is the only position, so nothing in the account offsets it. The 150,000 NOK in cash does not fall.
- **Can we get out?** Yes, as far as we know. We hold about 1,250 dollars of each. The price in a panic is not known.
- **What does the data not show?** Companies that went bankrupt. INSW before November 2016. In dollars the falls look worse, because the dollar rose against the krone in the 2020 crash. The basket's worst month was -25.6% in dollars, to 20 March 2020. We cannot count on that help again.

## 5. Scenarios

D to J do not include costs, except E. Dividends are left out.

| | What happens | Position, NOK | Alternative, NOK | Share of account | Inside the limits? | Chance, and label |
|---|---|---|---|---|---|---|
| A | **Nothing.** Shares flat for a year, no edge. Only costs | -1,000 | -750 | -0.4% | Yes | Not known |
| B | **Works a little.** Shares flat for a year, with the gain from row 11 above | -1,000 | -750 | -0.4% | Yes | Same as A, because we count on no gain |
| C | **Works in a good market.** Shares up 30% in a year, with the same gain | +29,000 | +29,250 | +11.6% | Yes | A gain of about this size was the middle of the past years (tested) |
| D | **Planned fall.** Every share falls 30% | -30,000 | About -900 | -12.0% | Yes | Not known for all at once. One share between two expiries: 5 of 960 cases (tested) |
| E | **Slump.** Every share falls 35% in a month and selling costs three times as much | -35,600 | -20,200 | -14.2% | Just inside 37,500 | Not seen in ten years. In 2008 the four shares fell about half within a month (tested, dollars) |
| F | **One company fails.** The largest holding goes to zero | -12,500 | 0 | -5.0% | **No,** over 7,500 for one position | Not known |
| G | **The idea is wrong.** Shares flat, and it trails the alternative by two standard deviations of a year's difference | Does not apply | Does not apply | Does not apply | Does not apply | It makes no claim that could be wrong |
| H | **The krone.** The dollar loses 10% against it, shares flat | -10,000 | -10,000 | -4.0% | Yes | Not known |
| I | **What takes us to the stop?** The fall that brings the account to 187,500 NOK | -62,500 | -62,500 | -25.0% | At the stop | One fall of 62.5%, or a smaller one spread over months of buying back. The past ten years came within 5,300 NOK of it in one year |
| J | **2015 again.** A slump of a year, with buying back every month | -96,000 | +6,000 | -38.4% | **No,** far past the stop | Happened once in the twelve years of prices we have (tested with seven shares, scaled to eight) |

**The sums.** A is 300 to buy, 300 to sell and 400 for a year of monthly changes, at 0.3% of each trade. The alternative is 300, 300 and 150. C adds 30,000 to A. The alternative in D is the average of the index in the basket's five worst months, and in E it is the index's own worst month, to 20 March 2020. E is 35,000 plus 0.9% of the remaining 65,000. J is -84,400 times 100,000 / 87,500, and the index over the same days, to 10 February 2016.

**What the table says:** a single bad month stays within the limits. A bad year does not, and only because the rule keeps buying. J decides, not D.

## 6. Start, length and stop

| | One trade | The whole strategy |
|---|---|---|
| **Starts when** | Decided at the close on 15 January 2027, bought at the close on 19 January, because 18 January is a US holiday | 15 January 2027, as planned. The first purchase buys nothing back, so the owner's question in section 7 first matters at the expiry of 19 February 2027. **Without an answer by then, no more is bought of a share below its average price paid.** The code does not do this yet ([issue 64](https://github.com/realnoodle/shipping-quant-fund/issues/64)) |
| **Does not start when** | A share or the krone rate has no price that day | The daily check reports a problem that nobody has explained |
| **Normal length** | One month at a time, renewed without end | Twelve expiries, as in the README |
| **Longest length** | None. A share is held for as long as the basket is | Defended again after twelve expiries, in January 2028 (proposed, not reviewed) |
| **Ends as planned** | It has no natural end | Shipping is no longer what the fund studies |
| **Ends at a loss** | No stop on one share. The planned loss is 3,750 NOK each | Stop and review at 187,500 NOK, the owner's limit. What happens to the shares then is not written down |
| **Ends because the reason is gone** | The company leaves shipping, merges or is delisted. What replaces it is not written down | An idea has passed its test and needs the room in the limits |
| **May start again when** | Not written down | After a review, by the owner's decision |

**Where the length comes from:** the monthly review is the fund's rhythm. No other length was compared.

**Three gaps this shows:** when buying back stops, what is sold at the stop, and what replaces a company that disappears. The first matters most and is asked below, for an answer by 19 February 2027. The others can be settled later, but before they happen.

## 7. Questions

| Asked by | Question | Answer | Open? |
|---|---|---|---|
| Author | Should the basket keep buying more of a share that has fallen below what we paid? | For the owner. **Proposed: no.** The planned loss then stays at about 30,000 NOK. In the past ten years that would have cost about 3,800 NOK a year in profit (28,600 instead of 32,400). In the 2015 to 2016 slump the lowest point would have been -48,200 instead of -84,400 (tested). "No" was preferred after seeing that one slump, and it earned less over the ten years. The answer is needed by 19 February 2027 | Yes, for buying back only. It does not hold up the first purchase |
| Reviewer | Is it still the same yardstick if the answer is no? | No. The tests of ideas keep the basket that is reset every month, because their rules say so. The paper basket would then be a separate, more careful version, and the two must not be mixed when results are compared | No |
| Author | Would it be enough to skip only the purchases that break the 37,500 limit? | Hardly. The lowest point in 2016 would still have been -76,900 (tested) | No |
| Author | Why put paper money in something with no edge? | To have a running measure and to learn our real costs. Nothing is lost but pretend money, but the same rule with real money would need a better reason | No |
