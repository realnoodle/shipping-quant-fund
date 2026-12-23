# How the agents work together

The README says who does what. This file says how work passes between them. The agents are the files in `.claude/agents/`, which Claude Code loads by itself when it is opened in this repository.

## Before each cycle: are the agents loaded?

The locks are the `tools:` lines in the agent files, and Claude Code applies them only when it starts the agent by name. Check that all six names are in the list of agents. If one is missing and a general agent follows its file instead, nothing is locked, and the result must say so.

## One idea, six hands

Each idea gets a folder, `ideas/<number>-<name>/`. Every step is a file, and each agent reads the files before its own.

| Step | Agent | File | Goes on when |
|---|---|---|---|
| 1 | `shipping-researcher` | `1-idea.md` | The rule has a pass mark and is posted on the issue before any test |
| 1b | `options-quant` | `defence.md`, first version | Every row of [the template](defence-template.md) is filled in, scenarios included |
| 2a | `quant-developer` | `2-code.md`. The code and tests go where `CLAUDE.md` says | Every sentence of the rule has code and a test on made-up prices |
| 2b | `options-quant` | `2-result.md` | The rule was run exactly as written. If it reached its mark, and is a monthly share rule, the calendar luck check was run too |
| 3 | `historian` | `3-objections.md` | The main number has been worked out a second time |
| 3b | `options-quant` | `defence.md`, second version. Only if the idea reached its mark | No check in "Skill or luck?" says no |
| 4 | `risk-officer` | `4-risk.md` | The position is inside the limits, or there is no position |
| 5 | `investment-chief` | `5-decision.md` | Always ends in a paper trade or none |

The developer writes the code and the analyst judges the result, so nobody marks their own work. If a test runs on QuantConnect, the owner pastes in the code between 2a and 2b and copies back the summary lines. Idea 1 was tested before the developer joined, so it has no `2-code.md`.

The dates in the monthly cycle are in the README. Every idea tried is listed in [ideas/README.md](../ideas/README.md), also the ones that failed.

## The defence

The owner asked on 23 December 2026 that every strategy is defended in writing: the arguments for and against, the tail risk, the possible outcomes, and when it starts, how long it runs and when it stops. The purpose is to take luck out of the decision. The layout is in [defence-template.md](defence-template.md). It applies to every kind of strategy, and to every idea that had not run on that date.

- **Before the test** it asks whether the idea deserves a try. The scenarios and the stopping rules are fixed here, before anyone knows the result.
- **After the historian** it asks whether the idea deserves money. An idea that missed its mark is dropped and gets no second version.
- The analyst collects the arguments, and the historian supplies the strongest one against. The investment chief compares the two files. An objection that is missing from the defence, or marked settled without a number, means none.
- The owner's questions are added to the last section. No trade is opened while one is open.
- **The pass mark and the defence are two decisions.** The mark in an idea's own rule decides whether the idea passed. The luck checks in the defence can only stop the paper money afterwards. They change no settled rule and add no try. Checks 5 (without the three best months) and 6 (twice the cost) were added on 23 December 2026, before the tests in issues 11, 42 and 58 had run.
- **Checks 5 and 6 in the options test (issue 11):** a month is an entry month, with all its companies averaged first, as in the test's own rule. That handles trades that overlap. Twice the cost means twice the fees and share trading costs. The gap between bid and ask stays at its real size, because the test already pays all of it.
- `test/defence.test.js` fails if a defence lacks a section, a scenario or a luck check, or still holds an empty field or cell. It cannot tell whether the arguments are good.
- **The share basket** claims no edge, so checks 2 to 6 do not apply. They ask whether an edge is real. Its figures against cash and a broad share index are shown as information. Its past figures cover only companies that still exist, so check 7 is answered and stated as a weakness, but does not stop it. The analyst writes its defence before its first decision on 15 January 2027 (issue 62).

The first example is [idea 5](../ideas/005-share-issuance/defence.md), before its test.

## The session that runs the cycle

An ordinary Claude Code session starts the agents one at a time. It has no vote.

- It gives each agent the folder and the date of the decision, and no opinion of its own.
- The historian, the risk officer and the investment chief cannot write files. The session saves their replies without editing them, and checks that the file is there before it starts the next agent.
- It posts the idea on its GitHub issue before step 2. The time of that comment shows that the rule came before the result.
- When the limit code exists, it runs it on the position before step 4 and saves the output unedited as `4-limits.txt`. The reviewer runs it again.
- If an agent returns a question or an error, it goes back to the agent whose file caused it. Files from earlier rounds are kept, with the reason for the new round.
- Finished work goes into a pull request, which follows `docs/reviewing.md`.

## The pass mark

The more ideas we try, the more likely it is that a worthless one passes by luck. The mark therefore rises with the number of tries.

Let k be the number of tries on the same kind of data, including the new one. The mark is the t-value that luck alone exceeds with probability 2.5% / k (a Bonferroni correction, normal approximation). In Python: `statistics.NormalDist().inv_cdf(1 - 0.025 / k)`, rounded to two decimals.

| k | 1 | 8 | 9 | 10 | 12 | 15 | 20 |
|---|---|---|---|---|---|---|---|
| Mark | 1.96 | 2.73 | 2.77 | 2.81 | 2.87 | 2.94 | 3.02 |

- **A try** is any run of a rule on real prices that could have been recorded as passed. A rerun after a change of data, period or parameter is a new try.
- **Not a try:** checking code against a known result, and runs labelled as background beforehand, because they cannot pass.
- **One exception:** a rerun that corrects an error replaces the first run. The error must be provable without looking at the result, and both results are reported.
- k and the mark are written down with the rule, before the run. k never goes down, and dropped ideas stay in it.
- Tries overlap, which makes the mark stricter than necessary. We do not discount for that, because the discount would be one more number to choose.
- Share prices and option prices are counted separately. The current counts are in [ideas/README.md](../ideas/README.md).
- An options test judged by resampling uses an interval instead of a t-value. The first one uses 95%, so its lower end is the 2.5th percentile. Later ones leave out 2.5% / k at the lower end.

## The calendar luck check

A monthly rule trades on one day of the month, and moving that day can turn a good result into a poor one. Idea 1 gave a negative t in 7 of 11 versions. Every monthly rule for shares that claims an advantage therefore also has to hold on other dates once it reaches its pass mark. The basket claims none and is left out. So are options: moving their date also changes the time to expiry. The check was written down in issue 54 before its first run. It also applies to the trend retest (issue 42), which has not run.

- Run the unchanged rule 21 times, deciding from 10 trading days before the monthly expiry to 10 after it. That covers more than nine in ten trading days. Trades follow at the next close, with the same costs. Do the same with the simple alternative.
- Average the daily profits of the 21 versions, as if the money were split equally over the dates. Divide by the standard deviation, subtract the same for the alternative, and add up per calendar month.
- **The t-value of those monthly differences must be at least 1.96,** the mark for a single try, because this is no new idea.
- Report the lowest, middle and highest t of the 21 as well. Never choose the best date.

It can only fail an idea, so it does not count as a try. A failed check is not a reason to change the rule and try again. It does not help against a mistake that all 21 versions share, such as missing companies or a period that happened to suit the rule. Cash earns no interest in it, which slightly favours the side with more money in shares.

`fund/calendar_luck.py` does the work for any signal in `fund/signals.py`. `python3 -m scripts.calendar_luck` runs it on the trend rule.

## What holds when the agents are wrong

The agents share one model, so six of them agreeing is one opinion. Three things do not depend on opinion:

- **The pass mark** is fixed before the test, by the rule above.
- **The limits** come from the owner. They are not code yet (issue 12), and the owner has said that the paper account does not need guardrails for now. Until then the risk officer checks by hand and says so.
- **The tools** are restricted. The risk officer and the investment chief can only read: they have no shell and no editing tools. `test/agents.test.js` fails if that changes.

The historian, the analyst and the developer do have a shell, because they calculate or run code. What they are told not to change is an instruction, not a lock. The review of the pull request is what catches it.

No agent may place an order, borrow, lend or change a limit.

## Who leads each issue

Every open issue has a `lead:` label. The lead decides what "done" means and checks it, and is not always the one who writes the code. The quant developer writes the limit code, for example, and the risk officer decides whether it is right. The historian leads nothing, because its job is to argue against what the others lead.
