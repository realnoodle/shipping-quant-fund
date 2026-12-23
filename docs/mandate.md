# Fund mandate

A small, systematic, multi-asset paper fund that studies one industry, shipping. It trades shares, and uses options, futures and other derivatives to hedge them. It starts with 250,000 NOK of pretend money. No real orders are placed.

The owner set the direction and the limits on 22 December 2026, and the purpose of hedging on 23 December 2026. If this page and the [README](../README.md) differ, the README's rules win.

## 1. What we are

- **Industry:** companies that own or run ships. Tankers and dry bulk come first. Container lines, gas carriers and maritime infrastructure are separate groups, each tested separately before it is traded.
- **Instruments:** shares first. Options, futures, exchange-traded funds and other derivatives are tools around them, above all for hedging. Options can also earn income on shares we already hold.
- **Why we hedge:** to raise the return for the risk we take, for example by capping losses. A hedge has to earn its cost, compared with simply holding fewer shares.
- **Which derivatives (our working choice, not reviewed by the owner):** bought options come first, because only they cap a loss. Futures on share indices can follow when an idea that has passed its test needs them. Oil, krone and freight futures are too large for this account. In our [first comparison](hedging.md#first-comparison-december-2026) no hedge beat holding fewer shares per unit of risk, though six-month puts had a smaller worst month and deepest fall. The basket is unhedged for now. No future is opened, even on paper, until the hedge has passed its own test, the contract is chosen and the owner has set how its loss is counted.
- **Direction:** the fund leans long. Short selling is a later, smaller part, on paper only, under the rules in the README.
- **Holding period:** weeks to months, reviewed on the monthly option expiry date. This is not high-frequency trading.
- **Broker assumed:** one, Saxo, so that shares can cover options in the same account.
- **Research:** past prices are tested and charted on QuantConnect's free plan. Paper trading runs in our own code, with a saved record and daily checks. Its first decision is on the expiry of 15 January 2027. A screen for paper trading waits until there are trades to show.

## 2. What we work on

1. **Finding an edge.** Trend, events such as canal closures, freight and cargo signals, and later pairs of similar companies. The Baltic freight indices need a paid licence, so two exchange-traded funds that hold freight contracts stand in for them: BDRY for dry bulk and BWET for tankers. They follow freight futures, not today's freight rates. We use them as signals: Norwegian private investors may not be able to buy them, see [Hedging](hedging.md#first-comparison-december-2026).
2. **Hedging and derivatives.** Futures sized by how closely they follow our shares, and bought puts and collars that cap a loss. The formulas and rules are in [Hedging](hedging.md).
3. **Options for return.** Call spreads and covered calls. We sell an option only when shares or another option cover it.
4. **How much to put where.** Fixed limits first. Sizing by volatility did not help in [our first test](../ideas/README.md), and Kelly sizing needs an edge we have already measured.
5. **Risk and proof.** Loss limits, stress tests against past shipping slumps, realistic trading costs, and tests on data the rule has not seen.

## 3. Limits

| Limit | Share of the starting account | Amount |
|---|---|---|
| Maximum loss per position | 3% | 7,500 NOK |
| Maximum loss across open positions | 15% | 37,500 NOK |
| Stop and review | 25% down | at 187,500 NOK |

For a share, a 30% fall counts as the planned loss, so one position is at most 25,000 NOK. A larger fall is possible. Hedging does not change these limits.

## 4. Who does what

| Role | Job |
|---|---|
| Shipping and macro researcher | Finds ideas and says what would prove them wrong |
| Options and quant analyst | Tests ideas and turns them into positions |
| Quant developer | Writes and maintains the strategy code. Cannot approve a trade |
| Historian | Argues the best case against each idea |
| Risk officer | Checks the limits and can block a trade |
| Investment chief | Picks one idea or none, and writes down why |

The historian and the investment chief are separate on purpose: the one who builds an idea should not be the one who attacks it or approves it. A technical reviewer merges code, and the owner sets limits and direction.

## 5. Rules for the work

- **No curve-fitting.** Fix the rule and its pass mark before the first run, test on unseen data, and count every idea tried. The mark rises with that count, and a monthly rule must also hold on other dates around the expiry. Both are explained in [How the agents work](agents.md#the-pass-mark).
- **Real costs.** Every test includes fees, the gap between buying and selling prices, and a volume filter.
- **Companies that disappeared count too.** Tests include merged and delisted companies wherever the data allows.
- **Separate parts.** Signals, position sizes and trade recording are to be separate Python modules, so that the same signal runs on QuantConnect and in our paper account.
- **Direct and technical.** Give the formula, the number and the criticism, and state uncertainty beside the result.
