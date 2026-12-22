# How the agents work together

The README says who does what. This file says how work passes between them. The agents are the files in `.claude/agents/`, which Claude Code loads by itself when it is opened in this repository. Check that it did, by asking for the list of agents. If a general agent is told to follow the file instead, its tools are not locked, and the result must say so.

## One idea, five hands

Each idea gets a folder, `ideas/<number>-<name>/`. Every step is a file, and each agent reads the files before its own.

| Step | Agent | File | Goes on when |
|---|---|---|---|
| 1 | `shipping-researcher` | `1-idea.md` | The rule has a pass mark and is posted on the issue before any test |
| 2 | `options-quant` | `2-result.md`, with its code beside it | The rule was run exactly as written |
| 3 | `historian` | `3-objections.md` | The main number has been worked out a second time |
| 4 | `risk-officer` | `4-risk.md` | The limit code has passed the position, or there is no position |
| 5 | `investment-chief` | `5-decision.md` | Always ends in a paper trade or none |

The dates in the monthly cycle are in the README. Every idea tried is listed in [ideas/README.md](../ideas/README.md), also the ones that failed.

## The session that runs the cycle

An ordinary Claude Code session starts the agents one at a time. It has no vote.

- It gives each agent the folder and the date of the decision, and no opinion of its own.
- The historian, the risk officer and the investment chief cannot write files. The session saves their replies without editing them, and checks that the file is there before it starts the next agent.
- It posts the idea on its GitHub issue before step 2. The time of that comment shows that the rule came before the result.
- If an agent returns a question or an error, it goes back to the agent whose file caused it. Files from earlier rounds are kept, with the reason for the new round.
- Finished work goes into a pull request, which follows `docs/reviewing.md`.

## What holds when the agents are wrong

The agents share one model, so five of them agreeing is one opinion. Three things do not depend on opinion:

- **The pass mark** is fixed before the test.
- **The limits** are code. Until the limit check from issue 12 exists, the risk officer has to block every position.
- **The tools** are restricted. The risk officer has no editing tools and its shell runs only the limit check and the tests. `test/agents.test.js` fails if that changes.

The historian and the analyst do have a shell, because they calculate. What they are told not to change is an instruction, not a lock. The review of the pull request is what catches it.

No agent may place an order, borrow, lend or change a limit.

## Who leads each issue

Every open issue has a `lead:` label. The lead decides what "done" means and checks it, and is not always the one who writes the code. The quant analyst writes the limit code, for example, and the risk officer checks it. The historian leads nothing, because its job is to argue against what the others lead.
