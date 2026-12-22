# Reviewing and merging

The owner does not review code. A reviewer that did not write the change checks it, merges it, and explains it in plain words.

## Who does what

| Role | Does | Does not |
|---|---|---|
| Author | Writes the change, tests it, opens the pull request, fixes what the reviewer finds | Merge their own pull request |
| Reviewer | Checks, sends problems back, merges, reports to the owner | Fix the author's code, or merge a change they wrote before another agent has reviewed it |
| The owner | Decides the matters listed below | Need to read code |

When the reviewer writes a change, such as an edit to this file, another agent reviews it. That agent tells the reviewer the result, and the reviewer may then merge.

## Handing over a pull request

1. The author opens the pull request and does not merge it.
2. The author sends the link to the project thread "Review and merge pull requests".
3. The reviewer replies to the author's thread with either the problems or the merge.

GitHub does not let an account approve its own pull requests, and all of these come from the owner's account. The review is therefore recorded in the merge message, not as a GitHub approval.

## What the reviewer checks

Every pull request:

- The reviewer runs `node --test` on the exact commit to be merged. The author's word is not enough.
- The change does what its issue asks, and nothing unrelated.
- The rules in `CLAUDE.md` are followed.
- No keys, passwords, account numbers or personal details.
- New data has a named source. Data is committed only if its terms allow publishing it.

Calculations and results:

- The main number is recomputed by a method that does not use the author's code.
- No decision uses information from after the day it was made.
- Costs are included, and the number of trades or months is stated.
- The rule was written down before it was run. Changes made after seeing results are listed.
- Any loss described as limited really is limited: every sold call is covered by shares or a bought call, and every sold put by cash or a bought put. Early exercise and legs with different expiry dates are considered.

Pages:

- They open without errors on a desktop and a phone width.

## Verdicts

- **Merge**: every check passes. Small remarks go to the author and do not hold the merge back.
- **Send back**: a wrong number, a broken test, a missing check or a broken rule. Nothing is merged until it is fixed and checked again.
- **Ask the owner**: the change is one of those below.

## Only the owner decides

- Anything that could place a real order, use real money, or connect to a broker account
- Paying for data or a service
- Changing who can see the repository, or publishing anyone else's data
- Changing what the fund is for, which markets it covers, or how much it may lose
- Deleting data or history that cannot be restored
- Loosening the rules in this file, or removing anything from this list

## Merging

Squash into `main`, one commit per pull request, and only the commit that was reviewed. If the author pushes again, the review starts again. The message says what was checked.

The reviewer then tells the owner, without code terms, what changed, what it means for the fund, and what is still weak or unproven.
