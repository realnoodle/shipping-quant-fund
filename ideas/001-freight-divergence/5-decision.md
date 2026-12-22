# Decision: 18 December 2026
## Decision
**NONE**: no paper trade is opened, because the only idea on the table, 001 (buy dry bulk shares after freight rose and the shares did not), missed its own pass mark.
## The number it rests on
**t = 1.03, against a pass mark of at least 2.0 from at least 12 trades.** It comes from 15 signal trades and 87 other months, using prices up to 18 December 2026 (Yahoo Finance).

- The signal trades averaged 5.99% a month after an assumed 1.0 point of costs. Other months averaged 0.93% without costs. The gap is 5.05 points, with an uncertainty of 4.93 points.
- The analyst and the historian got the same number from separate code. That confirms the arithmetic, not the prices: both used Yahoo.

Two facts lead to the same answer without relying on that number:

- The signal was off on 18 December 2026. Freight had risen 20.05% over the month, but the shares had risen 11.85% too, so even a passed rule would not have bought.
- The risk officer's verdict is "NOTHING TO CHECK", which is not a PASS. The limit code does not exist yet, so any position would be blocked.
## Why not the opposite
The best argument for the idea is that the test was too weak to see a real edge. The trades earned about 5 points a month more than other months, 10 of 15 gained after costs, and only 5.9% of the historian's random shuffles gave a gap that large. With so few trades, the gap had to be about 9.9 points to pass, so a real edge of 5 points would probably have failed too.

I do not accept it as a reason to trade, for three reasons:

- **The gain rests on very few trades.** Without the best one, April 2021, t falls to 0.51.
- **The result depends on the date.** When the historian moved the monthly calendar by up to five trading days either way, 7 of the 11 versions, counting the original, gave a negative t.
- **Freight may not be the cause.** Among the 47 months when the shares had not risen, adding the freight condition gave t = 0.76.

These checks came after the result and carry less weight than the pass mark. The verdict is "no edge shown", not "no edge exists".
## What would change it
- **For this decision:** only an error in the data or the code that, once corrected under the unchanged rule, brings t to 2.0 or higher. Even then there would be no trade for this date, because the signal was off and the limit code is missing.
- **For the freight story:** a new numbered idea, with its rule and pass mark fixed before any test. It should compare freight up with freight down only among months when the shares had fallen. It would need freight data from before 2018 and price histories that include delisted companies. Whether the fund can get these is not confirmed.
- **For any future trade:** the limit code from issue 12, a stated maximum loss in NOK, and the owner's number for the dry bulk segment limit.
## Stopping rule
**Idea 001 is dropped. It does not wait for more data.** The historian estimates that about 57 signal trades would be needed to settle it if the true gap is the one measured. That is roughly 32 years of data in total. The calendar shifts and other variants tried afterwards must not be used to revive it.

It stays in the count: 1 numbered idea tried, and at least 5 attempts including the four earlier checks in the README.

Process note: my role allows only the tools Read, Grep and Glob. I first opened the idea files with a shell command, sent before I had read that rule. It only read files. I then used the file reader, and saved this memo outside the repository at the request of the session running the cycle.
## In plain words
We are not making a paper trade this month, because the one idea we tested did not do well enough to rule out luck. Its average looked good, but much of that came from two lucky-looking months out of 15, and the rule was not saying "buy" on 18 December anyway. We are dropping the idea, and before any future trade can be approved we need the code that checks our loss limits and your number for the most we may put into dry bulk.
