# Risk check: Buy dry bulk shares for one month when the dry bulk freight fund rose over the past month and the shares did not
## Verdict
**NOTHING TO CHECK**: `2-result.md` says "No position: the idea did not pass", so there is no trade to measure against the limits on 18 December 2026.

This is not a PASS. Any position later attached to this idea needs a new check, and it would be a BLOCK while the limit code does not exist.
## What the code said
Nothing. The limit code does not exist, and there is no position file to give it.

Command run: `node scripts/check-limits.js`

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
- **The historian's file is missing.** I was asked to read `3-objections.md`, but it was not in the folder when I checked. By `docs/agents.md` it comes before this step, and it should hold the second calculation of the main number. I have not seen that calculation. The verdict here rests only on there being no position, but the file should be in place before the decision.
- **The idea sets no maximum loss.** It buys shares with no stop and no early exit, and gives no amount in NOK. Its worst past trade lost 22.82% after costs (signal of 15 October 2021, one of 15 trades, `2-result.md`). That is a past result, not a maximum. A later version needs a stated maximum loss before it can be checked.
- **Four shares, one segment.** SBLK, GNK, SB and DSX are all dry bulk companies. Holding all four is largely one bet, and the limit that should cover this has no number.
- **Currency.** The shares are priced in US dollars and the limits are in NOK. The idea leaves out exchange costs and moves against the krone.
- **For the owner:** the dry bulk segment limit still needs a number.
- **My own process.** My role allows only the limit check and the tests in the shell. I opened my role file, the idea files and a folder listing with ordinary shell read commands before I had read that rule. The hook that should refuse such commands did not stop them in this session. Nothing was changed. After that I used only the file reader and the command above. The missing block should be looked into, because the restriction is meant to be enforced by code.
