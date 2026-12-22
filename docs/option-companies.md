# Companies in the main option test

This is the company list for [issue 11](https://github.com/realnoodle/shipping-quant-fund/issues/11), found by searching SEC industry codes 4412 and 4400 under the rules in that issue. The owner has not reviewed the list. Items marked "from memory", "not read" or "not counted" are not verified.

Finished on 23 December 2026, and completed the same night after a first review. No option volumes, gaps or prices were looked at while making this list.

## How it was done
- Code 4412: the full list of 137 registrants, copied by the owner from the SEC's site.
- Code 4400: the list page is closed to automated readers, so the codes were taken from the SEC's quarterly
  [financial statement data sets](https://www.sec.gov/dera/data/financial-statement-data-sets), 2011 to the third quarter of 2026.
  63 quarters, 112 companies under the two codes.
- Limit: those files only hold companies that filed tagged accounts. US-rule accounts are covered from 2011, foreign companies
  with international accounting from about 2017. A 4400 company of the second kind that left before 2017 could be missing.
- Ship counts come from the annual reports, using the fleet stated closest to publication. A report published in year Y sets entries for Y+1.
- "Fit" means tankers plus dry bulk. Barges and tug-barges are not counted; ships on order and ships chartered in for a period are not counted.

## The list: 55 companies, plus SFL's background years

After the volume step, a company can only be removed because it had no listed options or because QuantConnect has no data for it.

Every year means every year with a listed share. Candidates from issue 11, all kept:
- Tankers, every year: FRO, STNG, DHT, TNK, INSW, NAT, TRMD (also its first listing, to 2013), TNP, ASC, HAFN, ECO, OSG, DSSI, GNRT, NNA
- Tankers, 2012 to 2024: EURN
- Dry bulk, every year: SBLK, GNK, GOGL, EGLE, SB, DSX, PANL, DRYS, BALT, EXM, PRGN, FREE, TOPS, SHIP, GLBS
- Dry bulk, to a last year: SALT 2020, NM 2022

Added:
| Ticker | Company | Entry years | Ships that fit, and source |
|---|---|---|---|
| NMM | Navios Partners | every year | above 60% in every year, see table below |
| CPLP | Capital Product Partners | 2012 to 2018 | above 60% in every year, see table below. Tanker spin-off announced in 2018 (year from memory) |
| SFL | SFL Corp | 2012 to 2014 | see table below |
| NAP | Navios Midstream | every year (to 2018) | 4 of 4 ([2015](https://www.sec.gov/Archives/edgar/data/1617049/000119312515095533/d888242d20f.htm)), 6 of 6 ([2018](https://www.sec.gov/Archives/edgar/data/1617049/000119312518077362/d492089d20f.htm)) |
| NEWL | NewLead | every year (to 2016) | 2 of 2 ([2013](https://www.sec.gov/Archives/edgar/data/1322587/000114420413048769/v344642_20f.htm)), 10 of 10 ([2015](https://www.sec.gov/Archives/edgar/data/1322587/000143774915010190/newl20141231_20f.htm)). Earlier: 19 of 19 delivered ([July 2011](https://www.sec.gov/Archives/edgar/data/1322587/000095012311063380/y04983e20vf.htm)), 4 of 4 ([May 2012](https://www.sec.gov/Archives/edgar/data/1322587/000114420412029795/v313240_20f.htm)) |
| GRIN | Grindrod Shipping | every year (2018 to 2024) | all owned ships dry bulk or tankers ([2019](https://www.sec.gov/Archives/edgar/data/1725293/000157587219000088/grr003_20f.htm)) |
| PSHG | Performance Shipping | from 2021 | 4 of 4 at publication ([April 2020](https://www.sec.gov/Archives/edgar/data/1481241/000091957420002887/d8501928_20-f.htm)); container ships before |
| CTRM | Castor Maritime | every year (from 2019) | 1 of 1 ([2019](https://www.sec.gov/Archives/edgar/data/1720161/000091957419000716/d8120351_20f.htm)), 29 of 29 ([2022](https://www.sec.gov/Archives/edgar/data/1720161/000114036122012285/brhc10035813_20f.htm)), 8 of 9 ([2026](https://www.sec.gov/Archives/edgar/data/1720161/000114036126014700/ef20060658_20f.htm)) |
| TORO | Toro | 2023, 2024 | tankers only when listed ([2023](https://www.sec.gov/Archives/edgar/data/1941131/000114036123010601/brhc10049321_20f.htm)); 1 of 5 ([2024](https://www.sec.gov/Archives/edgar/data/1941131/000114036124012747/ef20015325_20f.htm)) and 1 of 5 (2025) |
| IMPP | Imperial Petroleum | every year (from 2021) | 4 of 4 ([2022](https://www.sec.gov/Archives/edgar/data/1876581/000119312522088105/d263910d20f.htm)), 12 of 12 ([2023](https://www.sec.gov/Archives/edgar/data/1876581/000119312523089710/d419904d20f.htm)) |
| OP | OceanPal | 2021 to 2025 | 3 of 3 ([2022](https://www.sec.gov/Archives/edgar/data/1869467/000110465922043359/op-20211231x20f.htm)); [left for digital assets in 2025](https://www.nasdaq.com/press-release/oceanpal-inc-announces-nasdaq-ticker-change-op-svrn-2025-11-14) |
| PXS | Pyxis Tankers | every year (from 2015) | 5 of 5 ([2022](https://www.sec.gov/Archives/edgar/data/1640043/000149315222008700/form20-f.htm)), tankers and bulk carriers since |
| EDRY | EuroDry | every year (from 2018) | 7 of 7 ([2019](https://www.sec.gov/Archives/edgar/data/1731388/000091957419003068/d8225562_20-f.htm)), 11 of 11 (2026) |
| USEA | United Maritime | every year (from 2022) | reports name 5 to 8 bulk carriers ([2023](https://www.sec.gov/Archives/edgar/data/1912847/000114036123016228/brhc10049545_20f.htm)); total fleet not counted |
| HSHP | Himalaya Shipping | every year (from 2023) | 9 of 9 ([2024](https://www.sec.gov/Archives/edgar/data/1959455/000195945524000021/hshp-20231231.htm)) |
| CISS | C3is | every year (from 2023) | 4 of 4 ([2024](https://www.sec.gov/Archives/edgar/data/1951067/000119312524123906/d791411d20f.htm)) |
| ICON | Icon Energy | every year (from 2024) | 2 of 2 ([2025](https://www.sec.gov/Archives/edgar/data/1995574/000114036125015619/ef20042514_20-f.htm)) |
| CMDB | Costamare Bulkers | every year (from 2025) | 31 of 31 ([2026](https://www.sec.gov/Archives/edgar/data/2033535/000114036126011994/ef20066084_20f.htm)) |
| RBNE | Robin Energy | 2025, 2026 | 1 of 1 ([2025](https://www.sec.gov/Archives/edgar/data/2039060/000114036125013888/ef20046880_20f.htm)); gas carriers added later |
| RUBI | Rubico | every year (from 2025) | 2 of 2 ([2026](https://www.sec.gov/Archives/edgar/data/1943421/000114036126010621/ef20062694_20f.htm)) |
| NCT | Intercont | every year (from 2025) | one owned bulk carrier; the leased ones shown are bulk carriers too ([prospectus](https://www.sec.gov/Archives/edgar/data/2018529/000101376225004259/ea0201967-16.htm)) |
| BHO | B+H Ocean Carriers | 2012 (left in May) | [7 bulk ships, 9 tankers](https://en.wikipedia.org/wiki/B%2BH_Ocean_Carriers); annual report not read |

## Checks of candidates with other ships
- DRYS, in every year: see table below.
- OSG, in every year: 50 of 56 owned at end of 2012; 12 of 15 in [2020](https://www.sec.gov/Archives/edgar/data/75208/000149315220003938/form10k.htm) and [2023](https://www.sec.gov/Archives/edgar/data/75208/000149315223007123/form10-k.htm), three shuttle tankers being the others.
- EURN, out from 2025: after buying CMB.TECH in February 2024 it had about 44 tankers and bulk carriers against 57 wind farm crew boats, 2 storage ships and some container ships ([report of April 2024](https://www.sec.gov/Archives/edgar/data/1604481/000160448124000008/eurn-20231231.htm)); similar in [April 2025](https://www.sec.gov/Archives/edgar/data/1604481/000160448125000004/eurn-20241231.htm).

## SFL, every year
| Report | Fit | All | Share | Entry year | Result |
|---|---|---|---|---|---|
| [March 2011](https://www.sec.gov/Archives/edgar/data/1289877/000091957411002500/d1182253_20-f.htm) | 42 | 62 | 68% | 2012 | in |
| [April 2012](https://www.sec.gov/Archives/edgar/data/1289877/000091957412002937/d1284587_20-f.htm) | 44 | 65 | 68% | 2013 | in |
| [April 2013](https://www.sec.gov/Archives/edgar/data/1289877/000144530513000837/sfl201220-f.htm) | 38 | 61 | 62% | 2014 | in |
| [March 2014](https://www.sec.gov/Archives/edgar/data/1289877/000128987714000015/sfl201320-f.htm) | 36 | 61 | 59% | 2015 | background |
| [April 2015](https://www.sec.gov/Archives/edgar/data/1289877/000128987715000012/sfl201420-f.htm) | 35 | 64 | 55% | 2016 | background |
| [April 2016](https://www.sec.gov/Archives/edgar/data/1289877/000162828016013980/sfl201520-f.htm) | 40 | 70 | 57% | 2017 | background |
| [April 2017](https://www.sec.gov/Archives/edgar/data/1289877/000128987717000009/sfl201620-f.htm) | 38 | 71 | 54% | 2018 | background |
| [March 2018](https://www.sec.gov/Archives/edgar/data/1289877/000128987718000005/sfl201720-f.htm) | 36 | 69 | 52% | 2019 | background |
| [March 2019](https://www.sec.gov/Archives/edgar/data/1289877/000128987719000009/sfl201820-f.htm) onward | 31 | 86 | 36% | 2020 on | out, 45% or less in every later report |

## DRYS, every year
| Report | Fit | Ocean Rig drilling units | Other ships | Share with Ocean Rig | Share without | Entry year |
|---|---|---|---|---|---|---|
| [April 2011](https://www.sec.gov/Archives/edgar/data/1308858/000119312511099716/d20f.htm) | 37 | 3 | 0 | 92% | 100% | 2012 |
| [March 2012](https://www.sec.gov/Archives/edgar/data/1308858/000119312512118109/d316138d20f.htm) | 41 | 6 | 0 | 87% | 100% | 2013 |
| [March 2013](https://www.sec.gov/Archives/edgar/data/1308858/000091957413002527/d1368326_20-f.htm) | 46 | 6 | 0 | 88% | 100% | 2014 |
| [February 2014](https://www.sec.gov/Archives/edgar/data/1308858/000091957414001926/d1445555_20-f.htm) | 48 | 8 | 0 | 86% | 100% | 2015 |
| [March 2015](https://www.sec.gov/Archives/edgar/data/1308858/000091957415002763/d6341392_20-f.htm) | 49 | 10 | 0 | 83% | 100% | 2016 |
| [April 2016](https://www.sec.gov/Archives/edgar/data/1308858/000091957416012630/d7018799_20-f.htm) | 20 | 0 | 6 | 77% | 77% | 2017 |
| [March 2017](https://www.sec.gov/Archives/edgar/data/1308858/000091957417002663/d7424585_20-f.htm) | 13 | 0 | 6 | 68% | 68% | 2018 |
| [April 2018](https://www.sec.gov/Archives/edgar/data/1308858/000091957418002828/d7801391_20-f.htm) | 25 | 0 | 10 | 71% | 71% | 2019 |

In every year whichever way it is counted. Ocean Rig began regular trading on Nasdaq as ORIG on 6 October 2011 ([report of March 2012](https://www.sec.gov/Archives/edgar/data/1308858/000119312512118109/d316138d20f.htm))
and left DryShips' accounts on 8 June 2015 ([report of April 2016](https://www.sec.gov/Archives/edgar/data/1308858/000091957416012630/d7018799_20-f.htm)). DryShips held no shares from April 2016.
The other ships from 2016 are offshore ships, and in 2018 also four gas carriers.

## NMM, every year
| Report | Fit | Container ships | Share | Entry year |
|---|---|---|---|---|
| [February 2011](https://www.sec.gov/Archives/edgar/data/1415921/000095012311020777/y04615e20vf.htm) | 16 | 0 | 100% | 2012 |
| [March 2012](https://www.sec.gov/Archives/edgar/data/1415921/000119312512101446/d267374d20f.htm) | 18 | 0 | 100% | 2013 |
| [March 2013](https://www.sec.gov/Archives/edgar/data/1415921/000119312513110353/d501345d20f.htm) | 21 | 0 | 100% | 2014 |
| [March 2014](https://www.sec.gov/Archives/edgar/data/1415921/000119312514110362/d696148d20f.htm) | 25 | 5 | 83% | 2015 |
| [March 2015](https://www.sec.gov/Archives/edgar/data/1415921/000119312515091409/d888548d20f.htm) | 23 | 8 | 74% | 2016 |
| [March 2016](https://www.sec.gov/Archives/edgar/data/1415921/000119312516515161/d153048d20f.htm) | 23 | 8 | 74% | 2017 |
| [March 2017](https://www.sec.gov/Archives/edgar/data/1415921/000119312517080484/d358574d20f.htm) | 24 | 7 | 77% | 2018 |
| [April 2018](https://www.sec.gov/Archives/edgar/data/1415921/000119312518106840/d508884d20f.htm) | 29 | 7 | 81% | 2019 |
| [April 2019](https://www.sec.gov/Archives/edgar/data/1415921/000119312519101694/d724464d20f.htm) | 32 | 5 | 86% | 2020 |
| [April 2020](https://www.sec.gov/Archives/edgar/data/1415921/000119312520094726/d908803d20f.htm) | 35 | 10 | 78% | 2021 |
| [March 2021](https://www.sec.gov/Archives/edgar/data/1415921/000119312521102245/d72953d20f.htm) | 43 | 7 | 86% | 2022 |
| [April 2022](https://www.sec.gov/Archives/edgar/data/1415921/000119312522103006/d334431d20f.htm) | 91 | 37 | 71% | 2023 |
| [March 2023](https://www.sec.gov/Archives/edgar/data/1415921/000119312523079137/d420635d20f.htm) | at least 110 | at most 47 | at least 70% | 2024 |
| [April 2024](https://www.sec.gov/Archives/edgar/data/1415921/000119312524086122/d807524d20f.htm) | 113 | 36 | 76% | 2025 |
| [March 2025](https://www.sec.gov/Archives/edgar/data/1415921/000095017025046904/nmm-20241231.htm) | 107 | 45 | 70% | 2026 |

Ships on order and chartered-in ships are taken out where the report names them. In the reports from 2023 a few chartered-in ships may still be included.

## ESEA, every year with dry bulk ships
| Report | Fit | All | Share | Entry year |
|---|---|---|---|---|
| [April 2012](https://www.sec.gov/Archives/edgar/data/1341170/000091957412002928/d1286452_20-f.htm) | 5 | 15 | 33% | 2013 |
| [April 2013](https://www.sec.gov/Archives/edgar/data/1341170/000091957413002931/d1378549_20-f.htm) | 5 | 15 | 33% | 2014 |
| [April 2014](https://www.sec.gov/Archives/edgar/data/1341170/000091957414002798/d1473828_20-f.htm) | 4 | 14 | 29% | 2015 |
| [April 2015](https://www.sec.gov/Archives/edgar/data/1341170/000091957415003826/d1473828_20-f.htm) | 5 | 15 | 33% | 2016 |
| [May 2016](https://www.sec.gov/Archives/edgar/data/1341170/000091957416012713/d7086652_20-f.htm) | 5 | 12 | 42% | 2017 |
| [April 2017](https://www.sec.gov/Archives/edgar/data/1341170/000091957417003286/d7425598_20-f.htm) | 6 | 13 | 46% | 2018 |
| [May 2018](https://www.sec.gov/Archives/edgar/data/1341170/000091957418003228/d7878614a_20f-a.htm) | 6 | 17 | 35% | 2019 |

Out in every year. Its dry bulk ships moved to EuroDry (EDRY) in 2018. The report behind 2012 entries was not read.

## First entry dates
- PXS from 29 October 2015: the share came from a merger with LookSmart, completed on [28 October 2015](https://www.sec.gov/Archives/edgar/data/1640043/000095012316015497/pxs-20f_20151231.htm).
- PANL from 3 October 2014: the first trading day after the merger with the shell company Quartet ([report for 2014](https://www.sec.gov/Archives/edgar/data/1606909/000114420415020193/v405133_10k.htm)).
- No other company on the list is known to have listed through a merger since 2012 (from memory). The script for the volume step, which runs on QuantConnect and is not in this repository, also flags any share whose prices
  begin more than a year before the company's listing, and that is settled by hand before the results are used.

## Second counts
- SFL: the year-end fleet tables give 63% (2012), 61% (2013), 53% (2017) and 36% (2018). Only 2013 falls on the other side of 60%, see judgement 1.
- NMM, April 2022: counted ship by ship in the fleet table, 47 dry bulk, 44 tankers and 37 container ships. Same as the count from the text.
- CPLP, 2013 to 2016 reports: counted ship by ship, and the sums match the totals the reports give (25, 30, 30, 34).
- DRYS, April 2018: the ship types add up to the stated total of 35.

## CPLP, every year
| Report | Fit | All | Share | Entry year |
|---|---|---|---|---|
| [February 2011](https://www.sec.gov/Archives/edgar/data/1392326/000095015711000101/form20-f.htm) | 21 | 21 | 100% | 2012 |
| [February 2012](https://www.sec.gov/Archives/edgar/data/1392326/000119312512055592/d296594d20f.htm) | 27 | 27 | 100% | 2013 |
| [February 2013](https://www.sec.gov/Archives/edgar/data/1392326/000119312513038546/d472929d20f.htm) | 23 | 25 | 92% | 2014 |
| [February 2014](https://www.sec.gov/Archives/edgar/data/1392326/000119312514057161/d679697d20f.htm) | 23 | 30 | 77% | 2015 |
| [February 2015](https://www.sec.gov/Archives/edgar/data/1392326/000119312515063310/d868009d20f.htm) | 23 | 30 | 77% | 2016 |
| [February 2016](https://www.sec.gov/Archives/edgar/data/1392326/000119312516467071/d140476d20f.htm) | 25 | 34 | 74% | 2017 |
| [February 2017](https://www.sec.gov/Archives/edgar/data/1392326/000119312517030840/d327574d20f.htm) | 26 | 36 | 72% | 2018 |

The others were container ships. The report of [March 2018](https://www.sec.gov/Archives/edgar/data/1392326/000119312518070556/d537681d20f.htm), 27 of 37 (73%), would set 2019, but the company had announced its exit.

## Three judgements
1. SFL in 2015. The March 2014 report gives 59% at publication, but 36 of 59 (61%) at 31 December 2013. The count nearest publication was used for every company, so SFL is out for 2015.
2. NM in 2020. Its April 2019 accounts include Navios Containers, a separately listed company with about 29 container ships (number from memory). NM's own description of its fleet leaves them out, and on that basis it is all dry bulk plus a few tankers. With them it would be near 59%. Kept in.
3. EURN from 2025. If crew boats did not count as ships, it would stay in. The rule says offshore ships count, so it is out. This is after 2023 and cannot affect the volume threshold.

## Left out, with reasons
- Under 60%: ESEA (see table), CMRE (40 of 108 early 2024),
  TBSI ([22 of 49](https://www.sec.gov/Archives/edgar/data/1479920/000147992011000020/tbs10k_123110.htm), the rest general cargo ships), ISH (car carriers, rail ferries and others),
  ULTR (4 tankers against 2 container ships and its offshore supply ships, river fleet not counted), EHLD (container ships when listed).
- TK: its tankers belong to TNK, already on the list. KNOP and Teekay Offshore: shuttle tankers.
- Own no ships or charter in nearly all: HMR ([own statement](https://www.sec.gov/Archives/edgar/data/2029471/000095017025072593/hmr-20241231.htm)), HTCO ([charters from Topsheen](https://www.sec.gov/Archives/edgar/data/1928948/000121390025018123/ea0231767-20f_hightrend.htm)).
- AIOK: [two gas carriers](https://www.stocktitan.net/sec-filings/TORO/6-k-toro-corp-current-report-foreign-issuer-31c5b714f1a4.html).
- Other ship types, known from memory: ATCO, SSW, DAC, GSL, NMCI, TEU, ZIM, MATX, Horizon (container); GASS, LPG, NVGS, GLNG, GMLP, GLOG, GLOP, HMLP, DLNG, FLNG, CLCO, Teekay LNG (gas);
  SMHI, CKH, CDLR, HOS, TDW, Hermitage (offshore); cruise lines; KEX, Rand, ACL, Commercial Barge (barges and lakes); Odyssey, Caspian Services, Brookfield (other).
- Bond issuers or never listed in New York: CalPetro, Golden State Petroleum, American Petroleum Tankers, United Maritime Group, Petrogress and shell companies. From memory.
- Gone before January 2012, from memory: Arlington, OceanFreight, Omega Navigation, Crude Carriers, General Maritime (first company), Britannia Bulk and other old 4412 registrants.
