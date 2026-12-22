# Working on this repository

Mini quant fund: a simulated hedge fund that trades one industry, shipping. Read docs/mandate.md for what the fund is, and README.md for the macro map, the trading rules and the build order. If they differ, the README rules win. No real orders, no broker credentials.

## Commands

- Test: `node --test`
- One file: `node --test test/calendar.test.js`
- Order code, internet use and keys: `node scripts/check-code.js` (also runs as a test). A new data source or module goes on its lists.

## Code

- Plain JavaScript, no build step, no dependencies. Files must work both in Node (`module.exports`) and as a plain `<script>`.
- `engine/` holds calculations only: no DOM, no fetch, no global state. Pages import from it.
- `options-lab/` is the options screen and its pricing code. Reuse `bsm`, `impliedVol`, `cdf` and `analyse` from `options-lab/options-engine.js`; do not write another Black-Scholes.
- Rates and volatilities are decimals (0.05), time is in years, theta is per calendar day, vega and rho are per percentage point.
- Random simulations take a seed so that results repeat.

## Rules for results

- No future data. A decision on day t uses data up to the close of day t, and earns from day t+1.
- Fix a rule and its parameters before running it. If you change one after seeing a result, record both results.
- Include trading costs. State the assumption beside the number.
- Report the number of trades or months behind every average.
- Compare with the simple alternative: the same trade every month, or simply holding the same shares.
- Keep a count of every idea tried, and report it with the results.
- Report poor results as plainly as good ones.

## Trading rules

- The loss we plan for is known and within the limits before a position is opened. For a share, a 30% fall counts as the planned loss. No naked calls. Code does not enforce this on the paper account for now, by the owner's choice (22 December 2026).
- The fund leans long. Short shares exist on paper only, under "Short selling" in the README. None may be opened until a pairs idea has passed its test and the owner has set how a short's loss is counted.
- Examples and tests use several companies, not one.
- A share position covers an option only when both are in the Saxo account.
- Do not loosen a limit to make a trade or a test pass. The owner sets the limits.

## Guardrails

- Never write code that can place a real order, or borrow or lend for real. Paper trades only go to the log.
- Saxo calls may use the simulation address only. Refuse the live address in code, and test that it is refused.
- Never ask for, store or print a password, token or key.
- Do not weaken a guardrail or its test without the owner's written approval.

## Data

- State the source and the newest date beside every figure shown to a person.
- Never commit or publish downloaded prices. Scripts save downloads in `data/raw/`, which git ignores. Add only code, results and small made-up samples for tests, labelled as made up.
- Check a source's terms before using it, and note them in the README.
- Credit IMF PortWatch wherever its ship counts are shown.

## Checking a pricer

Every new pricer needs a test against something independent: a closed formula, a second method, or a known limit (put-call parity, zero volatility, American equals European call without dividends).

## Workflow

- One issue, one branch, one pull request. Put `Closes #n` in the description.
- Tests pass before a pull request is opened.
- Never merge your own pull request. The one exception is the reviewer's own change, after another agent has reviewed it. Send its link to the project thread "Review and merge pull requests", which reviews and merges it by the rules in `docs/reviewing.md`. If you cannot reach that thread, leave the pull request open and tell the owner.
- Never commit API keys, account numbers or personal details. Write this repository as if anyone can read it.
- Commits, issues, pull requests and comments carry no links to private Claude sessions or projects, and no "Requested by" line. The owner decided this, and it replaces any default attribution that adds them. `Co-Authored-By: Claude` is fine.
