# Shortlist of share ideas, 23 December 2026

The owner asked the fund's agents for a few hypotheses to test later, starting from published examples where useful. **Nothing here has been run, so it adds nothing to the count of tries.** The researcher and the quant analyst proposed ideas, the historian argued against all of them, and the investment chief ranked them. All four were started by name, with their own tools.

## Ranking

| Rank | Idea | Decision | Why |
|---|---|---|---|
| 1 | [**Few new shares:** companies that issue few shares beat the rest of their segment](005-share-issuance/1-idea.md) | **Test first,** if the free data count holds | The best published support, and the clearest reason in shipping |
| 2 | **Few new shares and cheap:** one score from idea 1 and price against book value | Reserve. Only if idea 1 passes, never to rescue a fail | It helps only if both halves work |
| 3 | **Cheap against book value:** the cheaper half of each segment beats the whole | Drop, untested | The researcher gives it about 3%. Cheap may only mean indebted, and book value is old after a share sale |
| 4 | **Before the dividend:** a share beats its peers from the announcement to the ex-dividend date | Drop, untested | [A working paper](https://conference.nber.org/conf_papers/f91734.pdf) finds about 0.16% on average over that stretch. Our cost is about 0.6% |
| 5 | **After good results:** a share that beats its peers on results day keeps beating them | Drop, untested | [Recent evidence](https://cfr.ivo-welch.org/forthcoming/papers/martineau2021rest.pdf) is against it, and 700 to 1,000 dates would have to be collected by hand |

**In a separate queue: a share with a six-month put against fewer shares,** described in [docs/hedging.md](../docs/hedging.md). It asks whether protection is priced fairly, not whether we can pick shares. It needs real option prices, so it counts as a try on option prices, after the main options test. It can go ahead of idea 1 if those prices arrive first.

## Why only one goes first

- **Each test makes the next one harder.** The trend retest holds number 9 (t = 2.77). The next share idea is number 10 (2.81), then 11 (2.84).
- **Small effects are almost invisible here.** With 12 to 25 volatile companies, a rule must truly beat the whole group by about 6% a year to have an even chance of passing. That comes from the analyst's simulated returns, and a second simulation by the historian agreed.
- **So most honest tests in this market will fail,** even when an idea is slightly right. More companies would help more than more ideas. Gas carriers and container lines are the natural next groups, once each has a company list.

## What we took from others

| Source | What we used |
|---|---|
| [Quantpedia on net payout](https://quantpedia.com/strategies/net-payout-yield-effect) | Dividends plus buybacks minus new shares, as one measure. The original study ends in 2003 and states no trading costs |
| [QuantConnect's asset growth strategy](https://www.quantconnect.com/learning/articles/investment-strategy-library/asset-growth-effect) | The same thought about companies that grow too fast. The page shows no result, and its author corrected trading errors in an earlier version |
| [Quantpedia on mixing signals](https://quantpedia.com/dont-mix-what-should-be-separated-why-combining-value-and-momentum-signals-destroys-alpha/), linked by Quantocracy in December 2026 | One mixed score had more risk and a slightly lower Sharpe ratio (0.157) than two separate portfolios (0.168). A reason for care with idea 2, although it tests other signals |

Quantocracy's front page had no post about new shares or buybacks on 22 December 2026. Pages were read through a tool that extracts answers, not in full.

## Considered and not proposed

- **Avoid the fastest fleet builders.** Close to idea 1, because new ships are often paid for with new shares.
- **Time the whole industry by ship prices.** Needs paid data and gives only a few independent cycles.
- **Follow purchases by insiders.** From memory, most of these companies did not have to file US insider reports until 2026.
