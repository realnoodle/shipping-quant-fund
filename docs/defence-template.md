# Defence template

Every idea has to be defended in writing before it gets money on paper. The aim is to separate skill from luck, and to know what we can lose. How it fits with the other files is in [How the agents work](agents.md#the-defence).

**How to use it.** Copy everything below the line to `ideas/<number>-<name>/defence.md` and replace every `{...}`. Keep the headings and all rows.

- **Two versions.** The first is written before the test and argues whether the idea deserves a try. The second is written after the historian's objections and argues whether it deserves money. The second keeps the first version's scenarios and adds the measured numbers beside them, so that nobody can make them kinder afterwards.
- **Label every number:** *tested* (our own run), *published* (with a link), *modelled*, *assumed* or *not known*. "Not known" is a good answer. A guess without a label is not.
- **Two to three pages.** Details stay in the other files, with a link.
- **A good defence cannot rescue a failed test.**

---

# Defence: {idea}

| | |
|---|---|
| Version | {before the test, or after the test} |
| Written by, on | {role, date} |
| Newest price used | {date and source, or none} |
| Position defended | {companies or contracts, NOK, how long we hold} |
| Kind of strategy, and why this kind | {what it does for the fund that our other positions do not, and why this tool fits the reason. "We lacked one of these" is not a reason} |

## 1. In short

{At most seven sentences, without jargon. What we buy. Why it should pay, and who is on the losing side. What we expect to gain and what we can lose, in NOK a year. When it starts and when it stops. The weakest point. What we ask for: a test, a paper trade, or nothing.}

## 2. For and against

At least as many arguments against as for, and never fewer than three. The strongest comes first in each table. After the test, the historian's strongest objection is copied word for word.

| For | Evidence and label | What weakens it |
|---|---|---|
| {argument} | {number, label, link} | {...} |

| Against | Evidence and label | Our answer | Settled? |
|---|---|---|---|
| {argument} | {number, label, link} | {...} | {yes, partly or no} |

## 3. Skill or luck?

The pass mark in the idea's own rule decides whether the idea passed. These checks decide whether it gets paper money: one "no" among the first eight rows means no trade. "Not run yet" is allowed only before the test, and "does not apply" only where [How the agents work](agents.md) says so.

| | Check | Answer | Holds? |
|---|---|---|---|
| 1 | Were the rule and its pass mark written down before the first run? | {link and time} | {yes or no} |
| 2 | Does it reach the mark, counting every idea tried? | {t, mark, number of tries} | {...} |
| 3 | Does it hold on other dates around the expiry? | {average t of 21 dates, needed 1.96} | {...} |
| 4 | Does it beat the simple alternative per unit of risk, after costs? | {both numbers} | {...} |
| 5 | Is the average difference from the alternative still above zero without its three best months? The three months in which the idea beat the alternative by most are taken out of both sides | {with and without} | {...} |
| 6 | Is the average difference still above zero at twice the assumed cost, on both sides? | {...} | {...} |
| 7 | Are companies that disappeared included? | {how many} | {...} |
| 8 | Did the historian get the same main number separately? | {both numbers} | {...} |
| 9 | How many independent bets are behind it? | {trades or months, companies, how closely they move together} | - |
| 10 | How likely was a pass if the idea is worthless, and if it is true? | {two chances, and the size of gain assumed} | - |
| 11 | What gain do we count on? | {measured gain, cut by at least half unless a reason is given} | - |
| 12 | How long until paper trading could show it is wrong? | {years} | - |

**If the idea bets on a gap closing** (statistical arbitrage in currencies, commodities or shares), also answer these. Removing the market takes away swings, not luck: a pair can be found by searching, like any other rule.

- What ties the two sides together in real life, beyond past prices?
- How many combinations were searched? Were they chosen and tested on different years?
- How many bets run at the same time, and how alike are they? Many small, unlike bets are what reduces luck.
- What do borrowing and dividends owed cost, and what caps the loss on the side sold short?

## 4. Tail risk

What the rare, bad outcomes look like, and why the planned loss is not the worst case.

| | Position | Simple alternative | Label |
|---|---|---|---|
| Planned loss, by the owner's rule | {NOK} | {NOK} | {...} |
| Bad year: 1 in 20 is worse | {NOK} | {NOK} | {...} |
| Average of the worst 2.5% of months | {NOK} | {NOK} | {...} |
| Worst month and deepest fall in the test | {NOK} | {NOK} | {...} |
| Largest possible loss | {NOK} | {NOK} | {...} |

- **Can we lose more than planned? How?** {yes or no, and the mechanism}
- **What falls at the same time?** {our other positions, and the sum}
- **Can we get out?** {days of normal trading, and the gap between bid and ask in a panic}
- **What does the data not show?** {crises before the first date, companies that are missing}

## 5. Scenarios

A to I are the same for every idea, so that ideas can be compared and nobody picks easy ones. J is chosen by the author and should hurt this idea most. Show the sums below the table. For options and futures, recalculate the price instead of using the share's fall. State a chance only if it was counted or modelled, otherwise write "not known".

| | What happens | Position, NOK | Alternative, NOK | Share of account | Inside the limits? | Chance, and label |
|---|---|---|---|---|---|---|
| A | **Nothing.** Shares flat for a year, no edge. Only costs | {...} | {...} | {...} | {...} | {...} |
| B | **Works a little.** Shares flat for a year, with the gain from row 11 above | {...} | {...} | {...} | {...} | {...} |
| C | **Works in a good market.** Shares up 30% in a year, with the same gain | {...} | {...} | {...} | {...} | {...} |
| D | **Planned fall.** Every share falls 30% | {...} | {...} | {...} | {...} | {...} |
| E | **Slump.** Every share falls 35% in a month and selling costs three times as much | {...} | {...} | {...} | {...} | {...} |
| F | **One company fails.** The largest holding goes to zero | {...} | {...} | {...} | {...} | {...} |
| G | **The idea is wrong.** Shares flat, and it trails the alternative by two standard deviations of a year's difference | {...} | {...} | {...} | {...} | {...} |
| H | **The krone.** The dollar loses 10% against it, shares flat | {...} | {...} | {...} | {...} | {...} |
| I | **What takes us to the stop?** The fall that brings the account to 187,500 NOK | {...} | {...} | {...} | {...} | {...} |
| J | **{Worst for this idea}** | {...} | {...} | {...} | {...} | {...} |

Why 30% and 35%: 30% is the owner's planned loss for a share. Four dry bulk shares fell 34.8% between 24 February and 23 March 2020 ([idea 1](../ideas/001-freight-divergence/3-objections.md)). The 10% for the dollar and the higher selling cost are assumptions.

**What the table says:** {two or three sentences. Which scenario decides, and is the gain in B worth the losses in D to G?}

## 6. Start, length and stop

Fixed before the test, for one trade and for the strategy as a whole. Changing any of it later is a new idea and a new try.

| | One trade | The whole strategy |
|---|---|---|
| **Starts when** | {signal, when we know it, and the price we trade at} | {what must be passed first, and the market conditions it needs} |
| **Does not start when** | {costs too high for the expected gain, data missing, limit full} | {conditions in which the reason does not hold} |
| **Normal length** | {days or months, and why} | {how many trades or months before it can be judged} |
| **Longest length** | {time limit, also if nothing has happened} | {date when it must be defended again} |
| **Ends as planned** | {what counts as finished} | {when the opportunity is used up} |
| **Ends at a loss** | {amount in NOK, or why there is no stop} | {a result clearly worse than the test: give the number} |
| **Ends because the reason is gone** | {a fact we can check, whatever the price} | {the same} |
| **May start again when** | {...} | {who decides, and on what new evidence} |

**Where the length comes from:** {the reason behind the idea, and what was measured on years that are not used in the test. Never the length that gave the best result.}

What usually decides, by kind of strategy:

| Kind | Starts | Length | Stops early when |
|---|---|---|---|
| A gap that should close (statistical arbitrage) | The gap is unusually wide and the tie between the two sides still holds | From how fast such gaps closed before, with a time limit | The tie breaks: a merger, a new rule, a changed contract |
| Trend | The price crosses its level | Until it crosses back | There is usually no other reason |
| Choosing between companies | On the monthly review | Until a later review drops the company | The figure it was chosen on was wrong or is out of date |
| Event, such as a canal closing | The event is confirmed, not rumoured | Until the effect should be in the price | The event ends or turns out differently |
| Options | Cost and price pass the rules in the [README](../README.md#how-we-would-trade) | At least two months before expiry it is closed | A dividend makes early exercise likely |
| Hedge | The risk exists | As long as the risk, never longer | It costs more than holding fewer shares |

## 7. Questions

The author writes the three hardest questions a sceptic would ask, and answers them. Questions from the owner are added below with their date. **No trade is opened while a question from the owner is open.**

| Asked by | Question | Answer | Open? |
|---|---|---|---|
| Author | {...} | {...} | {yes or no} |
