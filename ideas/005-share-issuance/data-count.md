# Are the share counts recent enough? Yes, by our estimate

Run on 23 December 2026, after the definition in [1-idea.md](1-idea.md#before-the-run) was published. No price or return was used, so this is not a try.

**About 95% of company-months have both counts the signal needs. The stopping line is 80%, so the idea may go on.** The estimate rests on 30 cases read in the filings, and its 95% range is about 85 to 99%.

| Step | Result |
|---|---|
| Company-months, January 2012 to December 2023 | 3,891 |
| Both counts tagged in the SEC's data sets | 1,204, or 31% |
| Not tagged | 2,687, of which 30 were drawn at random with seed 5 |
| Of those 30, both counts found in the filings | 28, or 93% |
| **Estimate** | 31% + 69% × 93% = **95%** |

Source: the SEC's [financial statement data sets](https://www.sec.gov/data-research/sec-markets-data/financial-statement-data-sets), first quarter of 2011 to third quarter of 2026, and the filings linked below.

## What this does and does not show

- **The counts exist, but not in a table.** The data sets hold only 31%. The rest must be read from the filings, checked, and committed as `share-counts.csv` before the test. That is the largest piece of work left: the 30 cases alone meant searching more than 300 filings.
- **The range covers only the luck of the sample.** Listing dates, delisting dates and bankruptcy months decide which months are counted. They were put in from memory and not checked. The tagged counts were not read by hand either.
- **Two cases pass only through a shareholder's filing** that quotes the company (EDRY, and TOPS in 2015). The rule allows any SEC filing. Without them the estimate is 91%, with a range of about 80 to 96%.
- **Having a count does not make it clean.** Reverse splits (TOPS, FreeSeas, DryShips) and several share classes need care when the table is built. OSG also had many warrants, which the rule leaves out, so its count can rise when they are used without a new share sale.
- **Tiny companies are included** that the volume filter would remove.
- **January 2024 to November 2026, background:** 31% of 1,043 company-months are tagged. No filings were read for this period, so there is no full estimate.

## The 30 cases

"Newest" is the date of the newest count and links to its filing. "Age" is in days on the decision day, at most 125. The earlier count must be 274 to 456 days older than the newest. Earlier counts come from other filings, which are not linked here.

| Company | Decision day | Newest | Age | Earlier | Passes | Note |
|---|---|---|---|---|---|---|
| TOPS | 2017-11-17 | [2017-11-15](https://www.sec.gov/Archives/edgar/data/1296484/000091957417008232/) | 2 | 2016-12-31 | Yes |  |
| GRIN | 2020-09-18 | [2020-09-08](https://www.sec.gov/Archives/edgar/data/1725293/000157587220000253/) | 10 | - | **No** | Reports from the year before show only the number used per share |
| NMM | 2022-06-17 | [2022-03-31](https://www.sec.gov/Archives/edgar/data/1415921/000119312522157420/) | 78 | 2021-06-30 | Yes |  |
| TRMD, first listing | 2012-03-16 | [2011-12-31](https://www.sec.gov/Archives/edgar/data/1168351/000091957412001964/) | 76 | 2010-12-31 | Yes | Stated in millions |
| STNG | 2015-03-20 | [2015-02-26](https://www.sec.gov/Archives/edgar/data/1483934/000110262415000305/) | 22 | 2014-02-24 | Yes |  |
| CTRM | 2022-01-21 | [2021-11-08](https://www.sec.gov/Archives/edgar/data/1720161/000091957421006655/) | 74 | 2020-12-31 | Yes |  |
| SB | 2023-05-19 | [2023-05-05](https://www.sec.gov/Archives/edgar/data/1434754/000131786123000023/) | 14 | 2022-05-20 | Yes |  |
| GOGL | 2022-05-20 | [2022-03-23](https://www.sec.gov/Archives/edgar/data/1029145/000102914522000010/) | 58 | 2020-12-31 | Yes |  |
| TRMD | 2023-03-17 | [2022-12-31](https://www.sec.gov/Archives/edgar/data/1655891/000110465923032987/) | 76 | 2021-12-31 | Yes |  |
| DHT | 2018-10-19 | [2018-06-30](https://www.sec.gov/Archives/edgar/data/1331284/000095015718000897/) | 111 | 2017-06-30 | Yes |  |
| FREE | 2014-01-17 | [2013-12-23](https://www.sec.gov/Archives/edgar/data/1325159/000114420413068597/) | 25 | 2012-12-31 | Yes | Filing date used for the newest count |
| EDRY | 2021-05-21 | [2021-01-29](https://www.sec.gov/Archives/edgar/data/1731388/000089534521000057/) | 112 | 2019-12-31 | Yes | From a shareholder's filing |
| NNA | 2016-03-18 | [2015-09-30](https://www.sec.gov/Archives/edgar/data/1437260/000119312515377109/) | 170 | - | **No** | Newest count found is 170 days old |
| SBLK | 2012-08-17 | [2012-07-10](https://www.sec.gov/Archives/edgar/data/1386716/000091957412004390/) | 38 | 2011-07-18 | Yes |  |
| GOGL | 2021-01-15 | [2020-09-30](https://www.sec.gov/Archives/edgar/data/1029145/000091957420007257/) | 107 | 2019-12-31 | Yes |  |
| NNA | 2020-06-19 | [2020-03-31](https://www.sec.gov/Archives/edgar/data/1437260/000119312520139019/) | 80 | 2019-06-30 | Yes |  |
| STNG | 2020-09-18 | [2020-08-05](https://www.sec.gov/Archives/edgar/data/1483934/000148393420000038/) | 44 | 2019-07-30 | Yes |  |
| DSX | 2021-05-21 | [2021-04-21](https://www.sec.gov/Archives/edgar/data/1318885/000091957421003094/) | 30 | 2020-03-30 | Yes |  |
| TNK | 2022-03-18 | [2022-01-27](https://www.sec.gov/Archives/edgar/data/1419945/000119312522020581/) | 50 | 2020-12-31 | Yes | From a shareholder's filing. The company's own from December 2021 passes too |
| GOGL | 2022-06-17 | [2022-03-31](https://www.sec.gov/Archives/edgar/data/1029145/000091957422003565/) | 78 | 2021-06-30 | Yes |  |
| CPLP | 2013-09-20 | [2013-08-05](https://www.sec.gov/Archives/edgar/data/1392326/000119312513319373/) | 46 | 2012-10-01 | Yes | Common and Class B units. Filing date used for both |
| GLBS | 2022-01-21 | [2021-09-30](https://www.sec.gov/Archives/edgar/data/1499780/000110465921144972/) | 113 | 2020-09-30 | Yes |  |
| PSHG | 2021-08-20 | [2021-06-30](https://www.sec.gov/Archives/edgar/data/1481241/000091957421004777/) | 51 | 2020-09-29 | Yes |  |
| NAT | 2014-06-20 | [2014-04-28](https://www.sec.gov/Archives/edgar/data/1000177/000091957414002860/) | 53 | 2013-05-03 | Yes |  |
| FRO | 2021-06-18 | [2021-03-31](https://www.sec.gov/Archives/edgar/data/913290/000091957421003874/) | 79 | 2020-03-31 | Yes |  |
| OSG | 2016-01-15 | [2015-11-03](https://www.sec.gov/Archives/edgar/data/75208/000114420415063833/) | 73 | 2014-12-31 | Yes | Two classes and many warrants |
| FREE | 2015-01-16 | [2015-01-07](https://www.sec.gov/Archives/edgar/data/1325159/000114420415001008/) | 9 | 2013-12-31 | Yes |  |
| DRYS | 2016-04-15 | [2016-03-29](https://www.sec.gov/Archives/edgar/data/1308858/000131786116000114/) | 17 | 2014-12-31 | Yes |  |
| EURN | 2021-03-19 | [2020-12-31](https://www.sec.gov/Archives/edgar/data/1604481/000091957421000738/) | 78 | 2019-12-31 | Yes |  |
| TOPS | 2015-08-21 | [2015-06-08](https://www.sec.gov/Archives/edgar/data/1296484/000091957415004808/) | 74 | 2014-06-05 | Yes | From a shareholder's filing |
