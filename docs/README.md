# Fund handbook

The starting page for how the fund works. It takes the place of a GitHub wiki, so that every change is reviewed and kept with the code.

| Page | What it answers |
|---|---|
| [Mandate](mandate.md) | What the fund is for, what it may trade and its limits |
| [Trading rules and plan](../README.md) | How we trade, the guardrails, the data and the build order |
| [Hedging](hedging.md) | Why we hedge, the formulas, and the rules for futures and other derivatives |
| [How the agents work](agents.md) | Who does what, the pass mark, and the calendar luck check |
| [Defence template](defence-template.md) | What every strategy must answer before it gets paper money: for and against, luck, tail risk, scenarios, start and stop |
| [Ideas tried](../ideas/README.md) | Every idea and its result, also the ones that failed |
| [Companies in the option test](option-companies.md) | Which companies are in the test and why |
| [Reviewing and merging](reviewing.md) | How a change is checked, and what only the owner decides |

## Where things stand, 23 December 2026

- **Paper account:** built, with a record of every decision and daily checks. The first decision is on the expiry of 15 January 2027. Its [defence](../ideas/000-basket/defence.md) shows why the owner decided on 23 December 2026 that it buys no more of a share that has fallen. How to run it is under [The running paper account](../README.md#the-running-paper-account).
- **Share ideas:** none has passed. The basket of eight shares is the yardstick and claims no edge. The trend rule showed no advantage on any of 21 dates around the expiry, see [the calendar luck check](agents.md#the-calendar-luck-check).
- **Options:** the companies for the main test are fixed. The volume step on QuantConnect comes next, then the test itself.
- **Hedging:** the purpose and rules are written. In a first comparison no hedge beat holding fewer shares per unit of risk, though some had smaller falls. The basket stays unhedged. Six-month puts at real prices are the proposed next test.

If two pages differ, the rules in the main [README](../README.md) win.
