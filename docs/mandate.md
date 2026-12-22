# Fund mandate

A small, systematic paper fund that studies one industry, shipping, and trades it through shares and options. It starts with 250,000 NOK of pretend money. No real orders are placed.

The owner set the direction and the limits on 22 December 2026. If this page and the [README](../README.md) differ, the README's rules win.

## 1. What we are

- **Industry:** companies that own or run ships. Tankers and dry bulk come first. Container lines, gas carriers and maritime infrastructure are separate groups, each tested separately before it is traded.
- **Instruments:** shares first. Options are one tool, for limiting a loss or earning income on shares we already hold. Exchange-traded funds may be used for hedging. Futures prices are signals only: one micro crude oil contract covers about 84,000 NOK of oil (December 2026), and its loss is not capped.
- **Direction:** the fund leans long. Short selling is a later, smaller part, on paper only, under the rules in the README.
- **Holding period:** weeks to months, reviewed on the monthly option expiry date. This is not high-frequency trading.
- **Broker assumed:** one, Saxo, so that shares can cover options in the same account.
- **Research:** past prices are tested and charted on QuantConnect's free plan. Paper trading runs in our own code. A screen for paper trading waits until there are trades to show.

## 2. What we work on

1. **Finding an edge.** Trend, events such as canal closures, freight and cargo signals, and later pairs of similar companies. The Baltic freight indices need a paid licence, so two exchange-traded funds that hold freight contracts stand in for them: BDRY for dry bulk and BWET for tankers. They follow freight futures, not today's freight rates.
2. **Options.** Call spreads and covered calls. We sell an option only when shares or another option cover it.
3. **How much to put where.** Fixed limits first. Sizing by volatility did not help in [our first test](../ideas/README.md), and Kelly sizing needs an edge we have already measured.
4. **Risk and proof.** Loss limits, stress tests against past shipping slumps, realistic trading costs, and tests on data the rule has not seen.

## 3. Limits

| Limit | Share of the starting account | Amount |
|---|---|---|
| Maximum loss per position | 3% | 7,500 NOK |
| Maximum loss across open positions | 15% | 37,500 NOK |
| Stop and review | 25% down | at 187,500 NOK |

For a share, a 30% fall counts as the planned loss, so one position is at most 25,000 NOK. A larger fall is possible.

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

- **No curve-fitting.** Fix the rule and its pass mark before the first run, test on unseen data, and count every idea tried.
- **Real costs.** Every test includes fees, the gap between buying and selling prices, and a volume filter.
- **Companies that disappeared count too.** Tests include merged and delisted companies wherever the data allows.
- **Separate parts.** Signals, position sizes and trade recording are to be separate Python modules, so that the same signal runs on QuantConnect and in our paper account.
- **Direct and technical.** Give the formula, the number and the criticism, and state uncertainty beside the result.
