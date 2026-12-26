# Mini quant fund: shipping

During the Christmas season of 2026, I decided I wanted to create a research project. I am by all means no expert nor do I claim to be one; I am simply intrigued and wish to learn. For full transparency: Designed and directed by me, coded alongside with Claude.

I decided therefore to construct a "miniature hedge fund" that studies one industry, shipping, and trades it on paper. Shares come first. Options, futures and other derivatives are tools around them, above all for hedging. The idea sprang to mind given OSEBX / OBX's rather infamous track record during volatile periods in the markets. It follows the forces that move freight rates, turns them into ideas with a planned loss, and reviews every position on the monthly option expiry date. No real orders are placed. What the fund is and how it works is in [the mandate](docs/mandate.md). If the two differ, the rules here win. All pages are listed in [the handbook](docs/README.md).

Other sectors come later, and only if shipping goes well; salmon is first in line.

## Why shipping?

- Its shares react to forces one can actually follow: oil, trade, wars, canals, interest rates and the number of ships.
- Much of that data is free.
- Oslo and New York list many of the same companies.
- Being small is, for once, not a disadvantage: large funds need more trading volume than many shipping shares offer.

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
| Distance | Ships per day through 28 straits and canals, e.g., Hormuz, Suez and Panama | IMF PortWatch |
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
- **Shipping shares fall when fear rises, but less reliably than the whole market.** The weekly correlation with changes in the VIX is -0.35 for the eight basket shares, -0.22 for the tankers and -0.38 for dry bulk, against -0.69 for the S&P 500 (505 weeks, December 2016 to December 2026, Yahoo Finance). Starting the weeks on another day gives -0.26 to -0.41 for the basket. These are moves in the same week, not a signal. `python3 -m scripts.basket_defence` recomputes them.
- **Explaining is not predicting.** Last month's freight move did not predict next month's shares. Neither did oil, or last month's or last year's winners. I have, in other words, yet to find an edge.

## How we would trade

| Rule | Reason |
|---|---|
| The loss we plan for is known and within the limits before a position is opened | No naked calls |
| The fund leans long | Shorts are allowed on paper only; see below |
| Derivatives hedge the shares, on paper | They should raise the return for the risk we take, e.g., by capping losses. See [Hedging](docs/hedging.md) |
| One broker is assumed | Shares can then cover options |
| Examples and tests use several companies, not one | One company's shares or options can behave unlike the rest |
| Options are traded in New York due to the rather illiquid options market at OSEBX / OBX | e.g., Frontline trades about 23,500 option contracts a day there, against about 160 in Oslo |
| Buy options with about six months left, close them with at least two months left | Time costs less per month, see below |
| Every position is reviewed on the monthly expiry date | A fixed rhythm, not a reaction to news |
| Two-part positions are checked before every ex-dividend date | The option we sold can be exercised early, which would leave us short the shares and owing the dividend |

"Monthly expiry" is our review date, not the length of the contract. Twelve expiries mean one year of paper trading.

### Paper account and limits

The account is 250,000 NOK of simulated capital, some may say I am a cheapskate even here. I've set these limits:

| Limit | Share of the starting account | Amount |
|---|---|---|
| Maximum loss per position | 3% | 7,500 NOK |
| Maximum loss across all open positions | 15% | 37,500 NOK |
| Stop and review when the account has fallen | 25% | at 187,500 NOK, a loss of 62,500 NOK. Not everything is sold, and nothing more is bought until the review is done, see [the steps](ideas/000-basket/defence.md#at-the-stop) |

**Loss on a share, decided by me:** a 30% fall counts as the planned loss, this is reflective of the account size. One share position is therefore at most 25,000 NOK, and shares are at most 125,000 NOK in total. A fall beyond 30% breaks the limit, and it happens: twelve tanker and dry bulk shares fell more than 30% between two monthly expiries in 1.5% of 2,448 cases from 2010 to December 2026. The worst single day was -41%. These are companies that still exist, so the true figure is probably higher (Yahoo Finance prices).

A limit per segment, e.g., tankers or dry bulk, is also needed; I have yet to settle on its number.

How the limits are applied. These are working rules which I have not reviewed yet:

- For options, the 7,500 NOK counts the price paid at the ask, minus the bid received, plus the fees to open and close. A trade that does not fit is skipped, never rounded up.
- The 3% is the planned maximum, not a hard ceiling. Early exercise of a sold call can add a dividend on top of it. The dividend rule below makes that less likely but cannot rule it out.
- Fees are assumed to be $2 per contract each way, or $8 for a spread opened and closed. Saxo Norway's price page shows USD 2.00 at its entry tier but does not state the unit, so "per contract" is an assumption on our part.
- A trade is skipped if its estimated total cost is more than a third of the spread's middle price, halfway between bid and ask. Total cost is the gap between bid and ask on both options at entry, counted once for opening and closing together, plus all fees. This cut-off is a judgement call rather than a tested number.

### Which companies and trades fit

Trading costs decide which options are usable, given the size of the account. This is modelled for six-month call spreads on 22 December 2026. It assumes a gap of $0.15 to $0.30 between bid and ask per option, $8 in fees, last year's share price swings as the volatility, a 4% interest rate, no dividends and 9.93 NOK to the dollar. Share prices are from Yahoo Finance.

| Spread | Most we plan to lose | Cost, share of the middle price |
|---|---|---|
| Scorpio Tankers $80/$95 | about 5,400 to 5,600 NOK | 7 to 13% |
| Teekay Tankers $95/$110 | about 5,400 to 5,500 NOK | 7 to 13% |
| Dorian LPG $49/$59 | about 3,700 to 3,800 NOK | 11 to 19% |
| Star Bulk $28/$34 | about 2,200 to 2,400 NOK | 19 to 34% |
| DHT $23/$28 | about 2,000 to 2,200 NOK | 21 to 38% |
| Nordic American Tankers $7/$9 | about 950 to 1,100 NOK | 52 to 93% |

Options on dearer shares are therefore relatively cheaper to trade. International Seaways and Danaos are just too large, at about 8,800 to 9,000 NOK. Nordic American Tankers fails the cost rule above, and DHT and Star Bulk fail it when the gap is wide. We do not know the real gaps yet, therefore every paper trade records them. The strikes that are actually listed may differ.

A covered call needs 100 shares. These fit within 25,000 NOK for DHT (23,300), BW LPG (22,900), Genco (24,600), Flex LNG (21,200) and CMB.TECH (20,300), and for cheaper shares such as Costamare, Pangaea, Hafnia, Safe Bulkers and Nordic American Tankers. Star Bulk just misses at 28,100. We have not tested whether covered calls pay.

### The dividend rule

Someone who holds the call we sold gains from exercising it early roughly when the dividend is larger than the time value left in the option. Time value is the option's bid minus the amount it is in the money. This rule is a proposal which I have not reviewed yet:

- Check every spread two trading days before the ex-dividend date, and again on the last trading day before it.
- If the sold call is in the money, the check says close the whole spread, unless the sold call's time value is more than twice the declared dividend. Without a usable quote, treat the time value as zero. The factor of two is a chosen safety margin, not a tested number.
- Close on the day of the first check that says so, at that day's closing bid and ask. If either option has no usable quote that day, try again to close on the last trading day before the ex-dividend date, whatever the second check says. If that also fails, keep the spread. If the sold call is not exercised, hold it until its normal closing day, when the normal exit rule applies: use the next day when both options have a quote, and after five trading days without one count the spread as worth zero.
- Never close only one half of a spread.
- Between the announcement of a dividend and its ex-dividend date, never open a spread whose sold call is already in the money.
- If a sold call is exercised anyway, I am told the same day and no agent acts on it. Paper trading books the dividend as a loss.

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

Single calls therefore have to earn their place against spreads in the tests.

Six months is the starting point. Two things still need checking with real prices: trading costs, and dividends. Frontline paid $8.37 a share in 2026, about 17% of today's price. Holders of a call do not receive that.

## Short selling

With real money there is no borrowing, no lending and no short selling. On 22 December 2026 I opened for short selling, albeit on paper only. The rules below are working rules which I have not reviewed yet:

- These rules are for shares of single companies. An index sold short as a hedge follows "Hedging" below.
- A share is sold short only as one half of a pair, against a long position of at least the same value. The fund as a whole always leans long.
- Borrowing costs and dividends owed are charged to the paper account.
- No cash is borrowed. Margin is only the security set aside for the short.
- A short has no natural maximum loss. No short is opened, even on paper, until a pairs idea has passed its test and I have set how its loss is counted.
- Uncovered calls stay forbidden.

## Hedging

On 23 December 2026 I decided that futures and other derivatives belong in the fund; the aim is to raise the return for the risk we take. The formulas, the rules and what is still open are in [Hedging](docs/hedging.md). In short:

- A hedge must beat both the unhedged shares and simply holding fewer shares, after costs.
- In a first comparison over 120 months, no hedge beat holding fewer shares per unit of risk, though some had smaller falls. The basket therefore stays unhedged for now. Bear in mind that the option prices in that comparison were modelled.
- Bought puts and collars can cap a loss. Futures only offset one, and their own loss has no cap.
- No future or short index fund is opened, even on paper, until the hedge has passed its own test, the contract is chosen and I have set how its loss is counted.
- The limits above are unchanged, and nothing here allows a real order.

## Guardrails

No agent or script may trade, borrow or lend with real money.

- The code contains no way to place a real order. Paper trades are only written to a log.
- Practice orders, if we add them, go to Saxo's simulation. The code accepts the simulation address and refuses the live one.
- No keys, passwords or tokens for a live account are stored anywhere in the project.
- I sign in myself and type the password myself.
- With real money: no borrowing, no lending and no short sales. On paper, only what "Short selling" and "Hedging" above allow.
- The technical reviewer does not merge a change that weakens a guardrail without my written approval.

What protects a real broker account:

| Guardrail | How | Where |
|---|---|---|
| Saxo simulation only | Any other address is refused. Nothing in the project calls Saxo yet | `engine/saxo-address.js` |
| No code that can place an order | A check reads every file. Only `scripts/download.js` may use the internet, only from its three sources, and it may not send anything. Code may load only a short list of named modules, and agents get no outside tools. Pages load their fonts from Google | `scripts/check-code.js` |
| No keys | The same check looks for keys, passwords and tokens | `scripts/check-code.js` |

The check is one of the tests, so it runs on every pull request. To run it alone: `node scripts/check-code.js`. The paper account has no guardrails in code for now, which was my choice. Its trading rules and loss limits are issue 12.

Python code is held to the same check, with one difference. Strategies for QuantConnect contain order calls, which are simulated in a backtest. They are allowed only in `quantconnect/`, and every class there must begin by stopping if someone starts it live. `fund/`, where the decisions are made, may not use the internet, open files or load QuantConnect.

What they cannot stop:

- **Code written to hide what it does.** The check looks for known patterns in text. It catches mistakes and plain attempts, not disguise.
- **A change to the guardrails themselves.** They are files in this repository. The review of each pull request protects them.
- **Anything done outside this code**, e.g., an agent using a browser or another program that is signed in to a broker. The protection there is that no agent is given a login.
- **A key in an unusual form.** The check knows common formats and names. GitHub keeps whatever is pushed, so a leaked key must be cancelled, not just deleted.

## Option prices

I use, or plan to use, four sources for three jobs. This is based on their documentation, except where marked unconfirmed. Only a short check of QuantConnect has been run, on 22 December 2026.

| Source | Used for | What it offers | Limits |
|---|---|---|---|
| QuantConnect, free plan | The long history study | US stock options from 2012 with bid, ask and open interest | Data may not leave its site, only our code and summary results. Code is pasted in by hand. The check found quotes for Frontline, Scorpio, DHT and Teekay Tankers in every year sampled from 2013. It used one contract per company, so it does not show full coverage |
| ThetaData, free plan | Work on our own computers | At least one year of daily US option prices, with bid and ask | Personal use only, no sharing, delete if the account closes |
| Massive, free plan (unconfirmed) | Alternative to ThetaData | Two years of daily US option prices, without bid and ask | We could not confirm this plan on its pricing page. Same personal-use limits expected |
| Saxo | Checking a few prices by hand | Current bid and ask in SaxoTrader | No automated access for now |

QuantConnect runs the tests on past prices and draws their charts. The fund desk shows paper trades only.

QuantConnect's standard settings miss early exercise before dividend dates, so the study needs its own rule for that.

QuantConnect is a place to run a study. It is neither the fund's engine nor connected to a broker.

## Who does what

| Role | Job | Cannot |
|---|---|---|
| Shipping and macro researcher | Keeps the macro map current and proposes at most three ideas a month | Propose without saying what would prove the idea wrong |
| Quant developer | Turns a written rule into tested Python for QuantConnect and our own paper trading | Change or judge the idea |
| Options and quant analyst | Runs the test, judges the result, and turns an idea into a position: price, maximum loss, chance of profit, cost | Change the idea |
| Historian | Argues the best case against each idea, using past data | Approve anything |
| Risk officer (CRO) | Checks the limits and can block a trade | Loosen a limit |
| Investment chief (CIO) | Picks one idea, or none, and writes down why | Override a block |
| Technical reviewer | Reviews, tests and merges code | Decide on trades |
| Me | I set the limits and the direction, and I am the only one who can place a real order | |

The agents are all Claude, i.e., similar models which can share the same blind spots. The limits therefore come from me and will be enforced by code (issue 12). Until that is built, the risk officer checks them by hand and says so.

The six fund roles are set up as agents in `.claude/agents/`. How work passes between them is in [docs/agents.md](docs/agents.md).

**The monthly cycle:** research three weeks before expiry, position design two weeks before, the historian one week before, the risk check two days before, the decision on expiry day, and last month's result recorded the day after.

## Build order

| Milestone | Finished when |
|---|---|
| 1. Shipping macro board | One page shows every force on the map, what changed this month, and how each shipping segment reacted |
| 2. Shipping research | Each idea has been tested on past data, with costs, and is either kept or dropped |
| 3. Share strategies | The basket is running on paper, and the trend and event ideas are kept or dropped |
| 4. Shipping options | We know from real prices whether shipping options have been cheap or expensive, and what six-month spreads would have returned |
| 5. Risk | Limits are enforced by code, the book has loss estimates and crisis tests, and hedges have been compared with holding fewer shares |
| 6. Fund desk and agents | The monthly cycle runs from idea to recorded decision, and one page shows the paper trades |
| 7. Paper trading | Twelve expiries have been logged and compared with simply holding shipping shares. One year is a test of discipline and cost estimates, not of profit |
| 8. Later | Swaps, structured products, counterparty risk, and other sectors |

The share strategies come in this order:

1. **Basket.** The four most traded tanker shares (FRO, DHT, INSW, STNG) and the four most traded dry bulk shares (SBLK, GNK, SB, PANL), by average dollar volume over the 30 days to 22 December 2026. Each gets 12,500 NOK, 100,000 NOK in all, reviewed monthly. This uses 30,000 of the 37,500 NOK loss limit and leaves room for one more full position. The basket claims no edge; it is simply what every other idea has to beat. Each month a position above 12,500 NOK is trimmed. A smaller one is filled up again only if the share is not below the average price paid for it, which I decided on 23 December 2026 ([why](ideas/000-basket/defence.md)). The tests of ideas, and the version on QuantConnect, keep a basket that is fully reset every month, as their rules say. (The choice of shares and amounts is a working rule which I have not reviewed yet.)
2. **Trend rule.** Hold each half only while its index is above its 210-day average. Retest it unchanged on QuantConnect with merged and delisted companies. It passes with a t of at least 2.77 against the basket, because it is the ninth try on the same data (see [the pass mark](docs/agents.md#the-pass-mark)), if it is also no worse than the basket per unit of risk since 2018 and holds in the [calendar luck check](docs/agents.md#the-calendar-luck-check). That check was added on 23 December 2026, before the retest has run.
3. **Few new shares.** Hold the companies in each segment that issue the fewest new shares. [The rule](ideas/005-share-issuance/1-idea.md) is written and not run. It needs t = 2.81, and waits for a check of its data and for QuantConnect. It was ranked first on [the shortlist](ideas/shortlist.md).
4. **Events.** Canal and strait disruptions. Research only, until enough events are counted.
5. **Pairs.** Last. The first form failed, see the [ideas tried](ideas/README.md).

## Data notes

- Backtests use companies that still exist, which makes results look better than they were.
- BWET has existed only since May 2023. There is therefore rather little one can prove about tankers with it.
- PortWatch misses ships that switch off their tracking. Recorded tankers through Hormuz fell from 44 a day in February 2026 to about 1 in March.
- Segments use New York listings. BW LPG counts from April 2024 and TORM from May 2020, because their New York prices often stood still before that. Oslo listings are downloaded in kroner beside them.
- Yahoo Finance access is unofficial and can stop working. Its prices are for personal use and are not passed on here.
- Ship counts are from IMF PortWatch. The IMF's terms allow copying and sharing with credit, and ask for permission before commercial use. They also ask people not to bulk-download by script, so the script reads [DataHub's copy](https://github.com/datasets/shipping-chokepoints) instead. That copy is a snapshot, last taken on 19 December 2026, so it can fall behind. We read the terms as DataHub quotes them, not on the IMF's own page.
- Short positions come from Finanstilsynet's public register, which publishes positions of 0.5% or more. We found no reuse terms for it, so the data is downloaded but not republished in bulk. Frontline is not in the register.
- This repository holds code and results, not third-party price data. Scripts download the data to each person's own computer. The tests use made-up numbers. After a download, `node scripts/findings.js` recomputes the figures under "What we know so far", except the VIX figures (see there) and the last point, which comes from separate tests that are not in this repository yet.

## Running it

You need Node 22 and Python 3.11 or later; there is nothing else to install:

```
node --test
python3 -m unittest discover test
node scripts/download.js
```

The last command downloads prices, ship counts and short positions into `data/raw/`, which git ignores, and lists missing days, repeated days, weekend rows, frozen prices and old figures. It ends with an error code if it finds a problem that is not on the short list of accepted gaps in `engine/universe.js`. Then `node scripts/build-board.js` measures how each force moves each segment and writes the macro board, one page with everything in it, to `data/raw/macro-board.html`. Open that file in a browser. Do not publish it, because it shows Yahoo Finance prices. The rules it follows are at the top of `engine/macro.js`. Behind a proxy, put `NODE_USE_ENV_PROXY=1` in front.

### Strategies

Strategies and paper trading are written in Python, in separate parts, so that the same signal runs on QuantConnect and in our own paper account:

| Part | File | Job |
|---|---|---|
| Signal | `fund/signals.py` | Looks at past prices and says which shares to hold |
| Portfolio | `fund/portfolio.py` | Turns that into whole shares to buy or sell |
| Execution | `fund/paper.py` here, `quantconnect/main.py` there | Decides on the monthly expiry day and trades at the next day's close |
| Monitoring | `fund/monitor.py`, only here | Compares the running account with its record, the limits and the past |

`python3 -m scripts.replay` runs every signal on the downloaded prices through the paper account. It checks the code and is no new evidence for a rule.

### The running paper account

`python3 -m scripts.paper`, after a download, brings the share basket's paper account up to date and checks it. The first decision is on the expiry of 15 January 2027. Before that it only says that there is nothing to do.

- **Record.** Every decision and trade is saved in `data/raw/paper-record.json`, which git ignores because it holds prices. Copy it somewhere safe after each run. Saved lines are never changed.
- **Complete prices only.** Nothing is saved when a New York trading day is missing, or when one of the eight shares or the krone rate has no price on the newest day. A krone rate more than 5% from the last good one counts as missing until the next trading day's rate agrees with it. Yahoo Finance has such errors, for example 7.74 on 20 March 2020 between 10.78 and 11.76. The largest real move between two trading days since 2015 was 4.2%. A smaller error, or one that lasts two days, is not caught. Download again later and rerun. If the exchange closed for an unplanned reason, add that day to `HOLIDAYS` in `fund/expiry.py`.
- **Same rule, same trades.** Each run replays the rule from the start and compares it with the record. If a date, company or number of shares differs, or a price by more than 0.1%, it reports a problem and saves nothing new. A share split after a trade also shows up as a problem, because Yahoo Finance then rescales old prices.
- **Corrections.** When a person has found the cause, e.g., a split or a corrected price, they accept the new version with a reason: `python3 -c "from scripts.paper import accept; accept('FRO split 2 for 1 on 3 May')"`. It prints what changes. The old lines stay in the record, with the dated correction and its reason beside them, and later runs compare with the correction. Never use it to undo a poor trade.
- **Limits.** It reports a planned loss above 7,500 NOK for one share or 37,500 NOK for all, a share more than 30% below the average price paid, and an account at or below 187,500 NOK. It reports only, and stops no trade.
- **Unusual results.** It compares the gain or loss in kroner with past periods of the same length since December 2016, when positions had the same size, and asks for a look when it is among the worst 2.5%. Those periods overlap, there are about ten years of them, and the companies all survived, so this is a prompt to look for errors, not proof that something broke.

Run it on each trading day after New York opens and before it closes. The day after expiry matters most: the decision must be saved before that close, when it is traded. Yahoo Finance can lack the last close earlier in the day (seen on the European morning of 23 December 2026). A decision saved after its trades is marked as late. All prices are turned into kroner at Yahoo's daily rate, whose closing time differs from New York's. Dividends are counted before tax. The assumed cost is 0.3% of each trade, for fees, the gap between bid and ask, and currency exchange; real quotes are not recorded yet.

To run a signal on QuantConnect, make a Python project there, add a folder `fund` with the files from `fund/`, and paste `quantconnect/main.py` into `main.py`. This has not been run there yet. The code has been checked against QuantConnect's published list of functions and against a small imitation of it in the tests.
