# How the agents work together

The README says who does what. This file says how work passes between them. The agents are the files in `.claude/agents/`, which Claude Code loads by itself when it is opened in this repository.

## Before each cycle: are the agents loaded?

The locks are the `tools:` lines in the agent files, and Claude Code applies them only when it starts the agent by name. Check that all six names are in the list of agents. If one is missing and a general agent follows its file instead, nothing is locked, and the result must say so.

## One idea, six hands

Each idea gets a folder, `ideas/<number>-<name>/`. Every step is a file, and each agent reads the files before its own.

| Step | Agent | File | Goes on when |
|---|---|---|---|
| 1 | `shipping-researcher` | `1-idea.md` | The rule has a pass mark and is posted on the issue before any test |
| 2a | `quant-developer` | `2-code.md`. The code and tests go where `CLAUDE.md` says | Every sentence of the rule has code and a test on made-up prices |
| 2b | `options-quant` | `2-result.md` | The rule was run exactly as written |
| 3 | `historian` | `3-objections.md` | The main number has been worked out a second time |
| 4 | `risk-officer` | `4-risk.md` | The position is inside the limits, or there is no position |
| 5 | `investment-chief` | `5-decision.md` | Always ends in a paper trade or none |

The developer writes the code and the analyst judges the result, so nobody marks their own work. If a test runs on QuantConnect, the owner pastes in the code between 2a and 2b and copies back the summary lines. Idea 1 was tested before the developer joined, so it has no `2-code.md`.

The dates in the monthly cycle are in the README. Every idea tried is listed in [ideas/README.md](../ideas/README.md), also the ones that failed.

## The session that runs the cycle

An ordinary Claude Code session starts the agents one at a time. It has no vote.

- It gives each agent the folder and the date of the decision, and no opinion of its own.
- The historian, the risk officer and the investment chief cannot write files. The session saves their replies without editing them, and checks that the file is there before it starts the next agent.
- It posts the idea on its GitHub issue before step 2. The time of that comment shows that the rule came before the result.
- When the limit code exists, it runs it on the position before step 4 and saves the output unedited as `4-limits.txt`. The reviewer runs it again.
- If an agent returns a question or an error, it goes back to the agent whose file caused it. Files from earlier rounds are kept, with the reason for the new round.
- Finished work goes into a pull request, which follows `docs/reviewing.md`.

## What holds when the agents are wrong

The agents share one model, so six of them agreeing is one opinion. Three things do not depend on opinion:

- **The pass mark** is fixed before the test.
- **The limits** come from the owner. They are not code yet (issue 12), and the owner has said that the paper account does not need guardrails for now. Until then the risk officer checks by hand and says so.
- **The tools** are restricted. The risk officer and the investment chief can only read: they have no shell and no editing tools. `test/agents.test.js` fails if that changes.

The historian, the analyst and the developer do have a shell, because they calculate or run code. What they are told not to change is an instruction, not a lock. The review of the pull request is what catches it.

No agent may place an order, borrow, lend or change a limit.

## Who leads each issue

Every open issue has a `lead:` label. The lead decides what "done" means and checks it, and is not always the one who writes the code. The quant developer writes the limit code, for example, and the risk officer decides whether it is right. The historian leads nothing, because its job is to argue against what the others lead.
