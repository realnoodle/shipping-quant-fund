# Hedging

The owner set the purpose on 23 December 2026: futures and other derivatives belong in the fund, and the mathematics of hedging should raise the return for the risk we take, for example by capping losses.

This page holds the principles and a first comparison on our own share basket. In that comparison no hedge beat simply holding fewer shares per unit of risk, though some had smaller falls. The basket stays unhedged for now. Nothing here changes a limit, and every hedge is on paper only.

## Two kinds of hedge

| | Offsetting a risk | Capping a loss |
|---|---|---|
| Tools | Futures, or an index fund sold short | Bought puts, put spreads and collars |
| What it does | Gains when a shared cause, such as the whole market, pulls our shares down | Sets a lowest price for the shares it covers |
| What it costs | Little to hold, but it gives up gains in the same way. Trading costs and moving to a new contract come on top | The price of the option, whether we need it or not. A collar pays for part of it by giving up gains above a level |
| What can go wrong | The hedge and the shares move apart. **The loss on the hedge has no cap** | The protection expires, costs more than it saves, or does not exist for a share |

A put spread caps the loss only down to its lower strike. Below that the shares keep falling unprotected.

## The formulas

**Size of an offsetting hedge.** The size that leaves the least variation is

    h* = ρ × σS / σF
    number of contracts = h* × value of the shares / (futures price × contract size)

σS and σF are the volatilities of the shares and of the hedge, and ρ is their correlation. All three are estimated from past prices and change over time.

**What is left.** With that size, 1 − ρ² of the variance remains, so √(1 − ρ²) of the volatility does. A middling correlation helps less than it sounds:

| Correlation | Variance left | Volatility removed |
|---|---|---|
| 0.5 | 75% | 13% |
| 0.8 | 36% | 40% |
| 0.9 | 19% | 56% |

For us this is a warning. In the weekly figures in the [README](../README.md#what-we-know-so-far), US and Chinese shares, oil, copper, the dollar and interest rates together explain 15% of the variance of tanker shares and 26% for dry bulk. A perfect hedge with all of them would have removed about 8% and 14% of the volatility. With the freight fund added, it is 39% and 48%, or about 22% and 28%. These are fitted to the past, so a real hedge would do worse.

**Largest loss with a put.** For one share bought at S with a put at strike K that costs P:

    largest loss = S − K + P, plus trading costs

A collar also sells a call and receives C, so its largest loss is S − K + P − C. This holds on the expiry date, for as many shares as the put covers. An example with made-up numbers: a share at $50 with a $45 put that costs $3 can lose at most $8, or 16%.

**When a hedge improves the return for the risk.** Measure this by the Sharpe ratio: return above the interest rate, divided by volatility. Adding a small amount of a hedge raises the portfolio's Sharpe ratio only if

    Sharpe of the hedge > correlation with the portfolio × Sharpe of the portfolio

A hedge has a negative correlation, so it may lose some money on average and still be worth having. If it costs more than that, holding fewer shares is better.

## Rules for a hedge

These are working rules that the owner has not reviewed.

1. **Name the risk first.** Write down what the hedge protects against, how large it is and when it ends.
2. **Compare it with holding fewer shares.** That is the free alternative. A hedge must beat both the unhedged basket and a smaller basket with the same volatility, after all costs.
3. **Report more than one number:** return, volatility, Sharpe ratio, worst fall, worst month, the share of variance left and the yearly cost.
4. **Never larger than the shares it protects.** A hedge that is larger is a bet on a fall.
5. **Estimate the size from the past only,** and fix in advance how often it is adjusted.
6. **Modelled option prices are labelled as modelled.** A result that rests on them is not proof. Real prices often charge more for protection against a fall.
7. **A hedge is an idea like any other.** Its rule and pass mark are written down before the test, and [it counts as a try](agents.md#the-pass-mark).

## How hedges count against the limits

- **A bought put** counts with its full price. The limits are unchanged, so a share position stays at 25,000 NOK at most, also with a put. Whether protected shares may be larger is for the owner to decide.
- **A futures contract or a short index fund** has no largest loss, and the margin is not one either. None is opened, even on paper, until the hedge has passed its own test, the contract is chosen and the owner has set how its loss is counted. Selling the shares of single companies short has its own rules, see [Short selling](../README.md#short-selling).
- **Margin is paid in cash as prices move.** A hedge can be right in the end and still run out of cash on the way. The paper account must be able to pay it without borrowing.
- **Uncovered options are never sold.** In a collar, the shares cover the call.

## First comparison, December 2026

This was a background run. It is not a test of an idea, nothing passed, and it does not count as a try. The basket holds eight shipping shares in equal amounts (Frontline, DHT, International Seaways, Scorpio Tankers, Star Bulk, Genco, Safe Bulkers and Pangaea) and is reset on each monthly expiry. It covers 120 months, 16 December 2016 to 18 December 2026, in dollars. Prices are from Yahoo Finance.

| Version | Return a year | Volatility | Sharpe | Worst month | Deepest fall |
|---|---|---|---|---|---|
| Unhedged | 28.5% | 36.4% | **0.80** | -25.6% | -44.4% |
| Short S&P 500 | 12.6% | 34.7% | 0.44 | -22.1% | -53.4% |
| Short Russell 2000 | 21.8% | 34.5% | 0.67 | -19.9% | -38.7% |
| S&P 500 puts, one month, modelled | 25.9% | 34.5% | 0.77 | -22.0% | -38.8% |
| Puts on each share, one month, modelled | -5.6% | 30.8% | -0.12 | -19.3% | -76.4% |
| Collar on each share, one month, modelled | -6.8% | 25.7% | -0.24 | -14.5% | -76.0% |
| Puts on each share, six months, modelled | 17.7% | 27.7% | 0.63 | **-14.0%** | **-32.7%** |
| Fewer shares: 76% basket, 24% Treasury bills | 23.2% | 27.7% | **0.80** | -19.5% | -35.1% |

The last row has the same volatility as the six-month puts. It earned 5.5 percentage points more a year, while the puts had the better worst month and a slightly smaller deepest fall. So the answer depends on the question:

- **Per unit of risk,** no hedge beat holding fewer shares.
- **For the size of the falls,** three did. Each is compared with fewer shares at its own volatility: six-month puts -32.7% against -35.1%, the Russell 2000 short -38.7% against -42.3%, and the S&P 500 puts -38.8% against -42.4%. This rests on one or two large falls, so it is weak evidence.

What limits these figures:

- **The option prices are modelled, not real.** Share puts use Black-Scholes with past volatility × 1.10, and index puts use the VIX plus 3 points. Real shipping options may cost more.
- **The six-month puts were added after the first results were seen,** which gives them an advantage the other rows lack.
- **Two errors were corrected.** The first run used too few weeks for the size of the index hedges. It gave a Sharpe ratio of 0.52 for the S&P 500, 0.71 for the Russell 2000 and 0.78 for the S&P 500 puts. After that, the technical review found that the volatility behind the one-month share options used 2026 prices in the first two months. The puts then showed -13.2% a year, 33.9% volatility, a Sharpe ratio of -0.31, a worst month of -43.1% and a deepest fall of -88.4%. The collar showed -6.5% a year and -0.23.
- **All eight companies still exist,** and the period was unusually good for shipping. That flatters every row, the unhedged one most.
- **Assumed costs:** 0.3% of shares traded, 0.05% a month for the index hedges, 3% of the premium for index puts and $0.12 a share for share options. Parts of contracts were allowed.

What we take from it, which the owner has not reviewed:

1. **No standing hedge on the basket for now.** Its 100,000 NOK of shares is 40% of the account, and the cash already limits the loss.
2. **Bought options are the tool for capping a loss.** One-month puts on each share lost money in the model, so six months is the length to test.
3. **Index futures wait** until an idea has passed its test and needs the market risk taken out. The smallest are the E-nano contracts, at about 13,400 NOK for the Russell 2000 and 36,800 NOK for the S&P 500 (December 2026). Saxo's public list does not show them, so that must be checked first.
4. **Oil, krone and freight futures are not used as hedges.** One contract is too large for the account, and oil follows the shares poorly. Oil and freight prices stay as signals.
5. **US-listed funds may be closed to us.** Since October 2024 Norwegian private investors cannot buy one without the required information sheet, [according to DNB](https://www.dnb.no/en/markets/shares/exchange-traded-products/etf/etf-priips-kid). We have not checked whether the freight funds BDRY and BWET have one.

**Proposed for a later test, not run:** does a share with a six-month put about 20% below its price earn a higher Sharpe ratio than fewer of the same shares, at real bid and ask prices? The model says no, so we expect it to fail unless real puts are cheaper than modelled. One contract covers 100 shares, so it fits the 25,000 NOK limit only for the cheaper shares.

## Not decided yet

- Whether index futures can be traded at Saxo in a size that fits a 250,000 NOK account
- How the loss on a future or a short is counted (the owner)
- Whether protected shares may be larger than 25,000 NOK (the owner)
