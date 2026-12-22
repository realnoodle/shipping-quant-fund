# Mini quant fund: shipping

A miniature hedge fund that studies one industry, shipping, and trades it on paper. It follows the forces that move freight rates, turns them into ideas with a known maximum loss, and reviews every position on the monthly option expiry date. No real orders are placed.

Other sectors come later, and only if shipping goes well. Salmon is first in line.

## Why shipping

- Its shares react to forces we can follow: oil, trade, wars, canals, interest rates and the number of ships.
- Much of that data is free.
- Oslo and New York list many of the same companies. We can hold shares in one and trade options in the other.
- Being small is not a disadvantage here. Large funds need more trading volume than many shipping shares offer.

## The macro map

```
 how much cargo ──┐
 how far it goes ─┼──> freight rates ──> shipping profits ──> share prices ──> options
 how many ships ──┘                            ▲                   ▲
                             fuel, interest rates          US market, fear (VIX)
```

| Force | What we watch | Free source |
|---|---|---|
| Cargo | Oil, copper, iron ore, Chinese shares | Yahoo Finance |
| Distance | Ships per day through 28 straits and canals, such as Hormuz, Suez and Panama | IMF PortWatch |
| Freight rates | BDRY (dry bulk) and BWET (tankers), two funds that hold freight contracts | Yahoo Finance |
| Number of ships | New orders, deliveries and scrapping | No free feed found yet. The board shows BIMCO's order figures, copied by hand from news reports |
| Costs | Fuel, US interest rates, the dollar | Yahoo Finance |
| Market mood | S&P 500, VIX, oil volatility | Yahoo Finance |
| Bets against | Short positions in Oslo shares | Finanstilsynet |

### What we know so far

Weekly data, January 2015 to 18 December 2026, unless stated:

- **Freight matters more than the general economy.** US and Chinese shares, oil, copper, the dollar and interest rates together explain 15% of weekly moves in tanker shares and 26% in dry bulk shares (624 weeks).
- Adding the freight fund raises that from 17% to 39% for tankers (189 weeks since May 2023) and from 31% to 48% for dry bulk (456 weeks since March 2018).
- **Segments behave differently.** Tankers and dry bulk have a correlation of 0.47 since 2019 (416 weeks), so "shipping" is not one bet.
- **The same kind of shock can go either way.** Tanker shares rose 18% in the six weeks after mid-December 2023, when ships began avoiding the Red Sea. They fell 6% in the three weeks around the Hormuz stoppage in March 2026, although oil rose 44%.
- **Explaining is not predicting.** Last month's freight move did not predict next month's shares. Neither did oil, or last month's or last year's winners. An edge still has to be found.

## How we trade

| Rule | Reason |
|---|---|
| Every position has a known maximum loss before it is opened | No naked calls and no uncovered short sales |
| Anything that combines shares and options is held at Saxo | Shares at Nordnet cannot cover options at Saxo |
| Nordnet is only for shares held on their own | |
| Options are traded in New York | Frontline trades about 23,500 option contracts a day there, against about 160 in Oslo |
| Buy options with about six months left, close them with at least two months left | Time costs less per month, see below |
| Every position is reviewed on the monthly expiry date | A fixed rhythm, not a reaction to news |
| Two-part positions are checked before every ex-dividend date | The option we sold can be exercised early, which would leave us short the shares and owing the dividend |

"Monthly expiry" is our review date, not the length of the contract. Twelve expiries means one year of paper trading.

### Paper account and limits

The account is 100,000 NOK of pretend money. The owner set these limits:

| Limit | Share of the starting account | Amount |
|---|---|---|
| Maximum loss per position | 3% | 3,000 NOK |
| Maximum loss across all open positions | 15% | 15,000 NOK |
| Stop and review when the account has fallen | 25% | at 75,000 NOK |

A limit per segment, such as tankers or dry bulk, is also needed. Its number is still open.

How the limits are applied. These are working rules that the owner has not reviewed:

- The 3,000 NOK counts the price paid at the ask, minus the bid received, plus the fees to open and close. A trade that does not fit is skipped, never rounded up.
- The 3% is the planned maximum, not a hard ceiling. Early exercise of a sold call can add a dividend on top of it. The dividend rule below makes that less likely but cannot rule it out.
- Fees are assumed to be $2 per contract each way, or $8 for a spread opened and closed. Saxo Norway's price page shows USD 2.00 at its entry tier but does not state the unit, so "per contract" is an assumption.
- A trade is skipped if its estimated total cost is more than a third of the spread's middle price, halfway between bid and ask. Total cost is the gap between bid and ask on both options at entry, counted once for opening and closing together, plus all fees. This cut-off is a judgement.

At this size, trading costs are the main obstacle. If the gap between bid and ask is $0.15 to $0.30 per option, they come to 19 to 34% of the middle price for a spread of about $200, such as Frontline $50/$55. Cheaper spreads cost relatively more: 28 to 51% at about $134. More expensive ones cost less: 11 to 19% at about $354. The real gaps are not known yet, so every paper trade records them. The $50/$60 Frontline spread in the table below costs more than 3,000 NOK for one contract at about 9.9 NOK to the dollar, so the account needs narrower spreads or cheaper shares.

### The dividend rule

Someone who holds the call we sold gains from exercising it early roughly when the dividend is larger than the time value left in the option. Time value is the option's bid minus the amount it is in the money. This rule is proposed and the owner has not reviewed it:

- Check every spread two trading days before the ex-dividend date, and again on the last trading day before it.
- If the sold call is in the money, the check says close the whole spread, unless the sold call's time value is more than twice the declared dividend. Without a usable quote, treat the time value as zero. The factor of two is a chosen safety margin, not a tested number.
- Close on the day of the first check that says so, at that day's closing bid and ask. If either option has no usable quote that day, try again to close on the last trading day before the ex-dividend date, whatever the second check says. If that also fails, keep the spread. If the sold call is not exercised, hold it until its normal closing day, when the normal exit rule applies: use the next day when both options have a quote, and after five trading days without one count the spread as worth zero.
- Never close only one half of a spread.
- Between the announcement of a dividend and its ex-dividend date, never open a spread whose sold call is already in the money.
- If a sold call is exercised anyway, the owner is told the same day and no agent acts on it. Paper trading books the dividend as a loss.

A holder can still exercise when it does not pay, and a dividend can be announced at short notice.

### Three, six or nine months?

Modelled for Frontline at $50.38 on 22 December 2026, with 55% volatility, a 4.33% interest rate and no dividends. One contract, held for one month:

| | 3 months | 6 months | 9 months |
|---|---|---|---|
| **$50 call costs** | $593 | $840 | $1,032 |
| Share price unchanged | -18% | -9% | -6% |
| Share price up 10% | +37% | +30% | +26% |
| Share price down 10% | -59% | -41% | -34% |
| **$50/$60 call spread costs** | $339 | $353 | $352 |
| Share price unchanged | -5% | -1% | 0% |
| Share price up 10% | +42% | +28% | +23% |
| Share price down 10% | -47% | -29% | -23% |

A spread buys one call and sells a higher one. It costs less than half as much as the six-month call, barely loses value while we wait, and loses at most its price unless the call we sold is exercised early. That can happen just before an ex-dividend date and leave us owing the dividend, which is why two-part positions are checked before each one. The other trade-off is a capped gain.

Single calls have to earn their place against spreads in the tests.

Six months is the starting point. Two things still need checking with real prices: trading costs, and dividends. Frontline paid $8.37 a share in 2026, about 17% of today's price. Owners of a call do not receive that.

## Guardrails

No agent or script may trade, borrow or lend with real money.

- The code contains no way to place a real order. Paper trades are only written to a log.
- Practice orders, if we add them, go to Saxo's simulation. The code accepts the simulation address and refuses the live one.
- No keys, passwords or tokens for a live account are stored anywhere in the project.
- The owner signs in personally and types the password personally.
- No borrowing, no lending of shares, no uncovered short sales, on paper either.
- The technical reviewer does not merge a change that weakens a guardrail without the owner's written approval.

What the code enforces:

| Guardrail | How | Where |
|---|---|---|
| Paper only | The log starts from 100,000 NOK of pretend money and takes paper trades, exercises of sold options and the owner's decisions. Loans, lending and deposits are refused | `engine/guardrails.js`, `scripts/paper-log.js` |
| Nothing sold without cover | Naked calls and short sales are refused. Cover counts once, at Saxo only, and must last at least as long as the option sold | `engine/guardrails.js` |
| No borrowed money | A trade is refused if the cash left does not cover the worst case of what was sold | `engine/guardrails.js` |
| Exercise of a sold option | Trading in that share stops until the owner's decision is in the log, and a notice for the owner is printed | `engine/guardrails.js`, `scripts/paper-log.js` |
| Saxo simulation only | Any other address is refused. Nothing in the project calls Saxo yet | `engine/guardrails.js` |
| No order code, no keys | A check reads every file. Only `scripts/download.js` may use the internet, only from its three sources, and it may not send anything. It runs on every pull request | `scripts/check-code.js` |

`node scripts/check-code.js` runs the file check. `node scripts/paper-log.js <log file> [entry.json]` checks a paper log and, if an entry is given, adds it. `test/guardrails.test.js` shows what an entry looks like.

What they cannot stop:

- **Code written to hide what it does.** The check looks for known patterns in text. It catches mistakes and plain attempts, not disguise.
- **A change to the guardrails themselves.** They are files in this repository. The review of each pull request protects them.
- **Anything done outside this code**, such as an agent using a browser or another program that is signed in to a broker. The protection there is that no agent is given a login.
- **A false log entry.** A price, an exercise or an owner's decision is taken as written. An entry edited afterwards is found only if it breaks a rule.
- **Silence.** Someone has to record an exercise and pass on the notice the same day. The code sends no messages.
- **Losses beyond the plan.** The 3%, 15% and 25% limits are not enforced yet (issue 12). The worst case above leaves out a dividend owed after early exercise, and changes in the dollar.

## Option prices

Four sources for three jobs. This is based on their documentation, except where marked unconfirmed. Nothing has been run yet.

| Source | Used for | What it offers | Limits |
|---|---|---|---|
| QuantConnect, free plan | The long history study | US stock options from 2012 with bid, ask and open interest | Data may not leave its site, only our code and summary results. Code is pasted in by hand. Not confirmed for Frontline |
| ThetaData, free plan | Work on our own computers | At least one year of daily US option prices, with bid and ask | Personal use only, no sharing, delete if the account closes |
| Massive, free plan (unconfirmed) | Alternative to ThetaData | Two years of daily US option prices, without bid and ask | We could not confirm this plan on its pricing page. Same personal-use limits expected |
| Saxo | Checking a few prices by hand | Current bid and ask in SaxoTrader | No automated access for now |

QuantConnect runs the tests on past prices and draws their charts. The fund desk shows paper trades only.

The first step is a short check that QuantConnect has Frontline and its expired contracts. Its standard settings also miss early exercise before dividend dates, so the study needs its own rule for that.

QuantConnect is a place to run a study. It is not the fund's engine, and it is not connected to a broker.

## Who does what

| Role | Job | Cannot |
|---|---|---|
| Shipping and macro researcher | Keeps the macro map current and proposes at most three ideas a month | Propose without saying what would prove the idea wrong |
| Options and quant analyst | Turns an idea into a position: price, maximum loss, chance of profit, cost | Change the idea |
| Historian | Argues the best case against each idea, using past data | Approve anything |
| Risk officer (CRO) | Checks the limits and can block a trade | Loosen a limit |
| Investment chief (CIO) | Picks one idea, or none, and writes down why | Override a block |
| Technical reviewer | Reviews, tests and merges code | Decide on trades |
| Owner | Sets the limits and the direction, and is the only one who can place a real order | |

The agents are similar models and can share the same blind spots. The limits are therefore code, not opinions.

The five fund roles are set up as agents in `.claude/agents/`. How work passes between them is in [docs/agents.md](docs/agents.md).

**The monthly cycle:** research three weeks before expiry, position design two weeks before, the historian one week before, the risk check two days before, the decision on expiry day, and last month's result recorded the day after.

## Build order

| Milestone | Finished when |
|---|---|
| 1. Shipping macro board | One page shows every force on the map, what changed this month, and how each shipping segment reacted |
| 2. Shipping research | Each idea has been tested on past data, with costs, and is either kept or dropped |
| 3. Frontline options | We know from real prices whether its options have been cheap or expensive, and what a six-month spread would have returned |
| 4. Risk | Limits are enforced by code, and the book has loss estimates and crisis tests |
| 5. Fund desk and agents | The monthly cycle runs from idea to recorded decision, and one page shows the paper trades |
| 6. Paper trading | Twelve expiries have been logged and compared with simply holding shipping shares. One year tests discipline and cost estimates, not profit |
| 7. Later | Swaps, structured products, counterparty risk, and other sectors |

## Data notes

- Backtests use companies that still exist, which makes results look better than they were.
- BWET has existed only since May 2023. Little can be proven about tankers with it.
- PortWatch misses ships that switch off their tracking. Recorded tankers through Hormuz fell from 44 a day in February 2026 to about 1 in March.
- Segments use New York listings. BW LPG counts from April 2024 and TORM from May 2020, because their New York prices often stood still before that. Oslo listings are downloaded in kroner beside them.
- Yahoo Finance access is unofficial and can stop working. Its prices are for personal use and are not passed on here.
- Ship counts are from IMF PortWatch. The IMF's terms allow copying and sharing with credit, and ask for permission before commercial use. They also ask people not to bulk-download by script, so the script reads [DataHub's copy](https://github.com/datasets/shipping-chokepoints) instead. That copy is a snapshot, last taken on 19 December 2026, so it can fall behind. We read the terms as DataHub quotes them, not on the IMF's own page.
- Short positions come from Finanstilsynet's public register, which publishes positions of 0.5% or more. We found no reuse terms for it, so the data is downloaded but not republished in bulk. Frontline is not in the register.
- This repository holds code and results, not third-party price data. Scripts download the data to each person's own computer. The tests use made-up numbers. After a download, `node scripts/findings.js` recomputes the figures under "What we know so far", except the last point, which comes from separate tests that are not in this repository yet.

## Running it

Node 22 or later, nothing to install:

```
node --test
node scripts/download.js
```

The second command downloads prices, ship counts and short positions into `data/raw/`, which git ignores, and lists missing days, repeated days, weekend rows, frozen prices and old figures. It ends with an error code if it finds a problem that is not on the short list of accepted gaps in `engine/universe.js`. Then `node scripts/build-board.js` measures how each force moves each segment and writes the macro board, one page with everything in it, to `data/raw/macro-board.html`. Open that file in a browser. Do not publish it, because it shows Yahoo Finance prices. The rules it follows are at the top of `engine/macro.js`. Behind a proxy, put `NODE_USE_ENV_PROXY=1` in front.
