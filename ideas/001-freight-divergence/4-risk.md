# Risk check: Buy dry bulk shares for one month when the dry bulk freight fund rose over the past month and the shares did not
## Verdict
**NOTHING TO CHECK**: `2-result.md` says "No position: the idea did not pass", so there is no trade to measure against the limits on 18 December 2026.

This is not a PASS. Any position later attached to this idea needs a new check, and it would be a BLOCK while the limit code does not exist.

This is the second round. The first was done before `3-objections.md` was in place. I have now read that file, and the verdict is the same.
## What the code said
Nothing. The limit code does not exist, and there is no position file to give it.

Command run again for this round: `node scripts/check-limits.js`

Output, shortened: `Error: Cannot find module '/home/user/shipping-quant-fund/scripts/check-limits.js'`, `code: 'MODULE_NOT_FOUND'`, exit code 1.

`docs/agents.md` says that this code comes with issue 12, and that every position has to be blocked until then.
## Limits
The allowed amounts are from README.md. No code worked out the last column. It says only what follows from there being no trade.

| Limit | Allowed | Used after this trade |
|---|---|---|
| Maximum loss per position | 3% of the starting account, 3,000 NOK | No position |
| Maximum loss across all open positions | 15% of the starting account, 15,000 NOK | This idea adds nothing. The total is not known: I found no log of open positions in the repository |
| Stop and review when the account has fallen | 25%, at 75,000 NOK | This idea changes nothing. The account's current value is not known: I found no record of it |
| Limit per segment, here dry bulk | **Missing**: the README says its number is still open | Cannot be checked |
## Not covered by the code
These points matter only if someone later proposes a position like this one. The past losses are from `2-result.md` and `3-objections.md`, and I did not recalculate them.

- **The idea sets no maximum loss.** It buys shares with no stop and no early exit, and gives no amount in NOK. A later version needs a stated maximum loss before it can be checked.
- **Past losses are not a maximum.** The rule's worst trade lost 21.82% before costs and 22.82% after (18 October to 22 November 2021, one of 15 trades). Simply holding the same shares lost 34.8% from 24 February to 23 March 2020, when the signal was off.
- **The worst period is not in the test.** The historian notes that BDRY started in March 2018, so the dry bulk collapse of 2014 to 2016 is missing. Losses from this test should not be used as the worst case.
- **Four shares, one segment.** In the worst trade all four fell together, by 16.6% to 26.2%. Holding all four is largely one bet, and the limit that should cover this has no number.
- **A US market hedge may not help.** SPY rose during both of the rule's worst trades, by 4.56% in 2021 and 1.45% in 2024.
- **Trading costs.** The historian found entry prices as low as $1.20 for SB and $1.23 for DSX, where a one-cent price step is about 0.8%. The real gaps between bid and ask are not known.
- **Currency.** The shares are priced in US dollars and the limits are in NOK. The idea leaves out exchange costs and moves against the krone.
- **For the owner:** the dry bulk segment limit still needs a number.
- **My own process.** My first memo said the hook on shell commands did not stop me. The session running the cycle has since explained why: it could not load the repository's agents, so I am a general agent told to follow the role file, and the hook was never active. My limits in this run were therefore instructions, not a lock. In this round I used the file reader and the one allowed command. I also wrote this memo to a file outside the repository, at that session's request, with a tool my role does not list.
