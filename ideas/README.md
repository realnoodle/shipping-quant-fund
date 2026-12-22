# Ideas tried

Every idea is listed here, also the ones that failed. How an idea moves through its folder is described in [docs/agents.md](../docs/agents.md).

| No. | Idea | Main number and pass mark | Trades | Outcome |
|---|---|---|---|---|
| 1 | [Buy dry bulk shares when the freight fund rose and they did not](001-freight-divergence/1-idea.md) | t = 1.03, needed 2.0 | 15, May 2018 to October 2026 | Dropped, no trade |

The README of the repository describes four earlier checks (freight, oil, last month's winners, last year's winners). None predicted next month's shares, and they were not numbered. Counting them, at least five things have been tried on largely the same data.

Source of the figures: Yahoo Finance daily prices up to 18 December 2026.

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

- A general agent followed the developer's file, because the session had not loaded the new agent yet. It had more tools than the role allows.
- It asked about two things the idea file leaves out: a volume filter and the size of a position. The researcher now has to state the lowest daily volume.
- Nothing has run on QuantConnect.
