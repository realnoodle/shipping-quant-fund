# Companies in the main option test

This is the company list for [issue 11](https://github.com/realnoodle/shipping-quant-fund/issues/11), found by searching SEC industry codes 4412 and 4400 under the rules in that issue. The owner has not reviewed the list. Items marked "from memory" or "not counted" are not verified.

Finished on 23 December 2026. No option volumes, gaps or prices were looked at while making this list.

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
| NMM | Navios Partners | every year | 35 of 45 ([2020](https://www.sec.gov/Archives/edgar/data/1415921/000119312520094726/d908803d20f.htm)), 43 of 50 (2021), 91 of 128 ([2022](https://www.sec.gov/Archives/edgar/data/1415921/000119312522103006/d334431d20f.htm)), 113 of 149 ([2024](https://www.sec.gov/Archives/edgar/data/1415921/000119312524086122/d807524d20f.htm)), 107 of 152 ([2025](https://www.sec.gov/Archives/edgar/data/1415921/000095017025046904/nmm-20241231.htm)); 2023 at least 110 of 157, exact count not made |
| CPLP | Capital Product Partners | 2012 to 2018 | 26 of 36 ([2017](https://www.sec.gov/Archives/edgar/data/1392326/000119312517030840/d327574d20f.htm)), 27 of 37 ([2018](https://www.sec.gov/Archives/edgar/data/1392326/000119312518070556/d537681d20f.htm)). Tanker spin-off announced in 2018 (year from memory); 1 of 11 [after](https://www.sec.gov/Archives/edgar/data/1392326/000119312519122567/d736127d20f.htm). 2013 to 2016: mostly tankers, totals not counted |
| SFL | SFL Corp | 2012 to 2014 | see table below |
| NAP | Navios Midstream | every year (to 2018) | 4 of 4 ([2015](https://www.sec.gov/Archives/edgar/data/1617049/000119312515095533/d888242d20f.htm)), 6 of 6 ([2018](https://www.sec.gov/Archives/edgar/data/1617049/000119312518077362/d492089d20f.htm)) |
| NEWL | NewLead | every year (to 2016) | 2 of 2 ([2013](https://www.sec.gov/Archives/edgar/data/1322587/000114420413048769/v344642_20f.htm)), 10 of 10 ([2015](https://www.sec.gov/Archives/edgar/data/1322587/000143774915010190/newl20141231_20f.htm)). Report behind 2012 entries not read |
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
- DRYS, in every year: 41 of about 47 (March 2012, drilling units from memory), 20 of 26 (2016, offshore ships from later reports), 13 of 19 (2017, same), [25 of 35 (2018)](https://www.sec.gov/Archives/edgar/data/1308858/000091957418002828/d7801391_20-f.htm), [25 of 31 (2019)](https://www.sec.gov/Archives/edgar/data/1308858/000091957419002125/d8124519_20-f.htm).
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

## Three judgements
1. SFL in 2015. The March 2014 report gives 59% at publication, but 36 of 59 (61%) at 31 December 2013. The count nearest publication was used for every company, so SFL is out for 2015.
2. NM in 2020. Its April 2019 accounts include Navios Containers, a separately listed company with about 29 container ships (number from memory). NM's own description of its fleet leaves them out, and on that basis it is all dry bulk plus a few tankers. With them it would be near 59%. Kept in.
3. EURN from 2025. If crew boats did not count as ships, it would stay in. The rule says offshore ships count, so it is out. This is after 2023 and cannot affect the volume threshold.

## Left out, with reasons
- Under 60%: ESEA (4 of 14 in 2014, 5 of 15 in 2015, 6 of 13 in 2017, container ships only since), CMRE (40 of 108 early 2024),
  TBSI ([22 of 49](https://www.sec.gov/Archives/edgar/data/1479920/000147992011000020/tbs10k_123110.htm), the rest general cargo ships), ISH (car carriers, rail ferries and others),
  ULTR (4 tankers against 2 container ships and its offshore supply ships, river fleet not counted), EHLD (container ships when listed).
- TK: its tankers belong to TNK, already on the list. KNOP and Teekay Offshore: shuttle tankers.
- Own no ships or charter in nearly all: HMR ([own statement](https://www.sec.gov/Archives/edgar/data/2029471/000095017025072593/hmr-20241231.htm)), HTCO ([charters from Topsheen](https://www.sec.gov/Archives/edgar/data/1928948/000121390025018123/ea0231767-20f_hightrend.htm)).
- AIOK: [two gas carriers](https://www.stocktitan.net/sec-filings/TORO/6-k-toro-corp-current-report-foreign-issuer-31c5b714f1a4.html).
- Other ship types, known from memory: ATCO, SSW, DAC, GSL, NMCI, TEU, ZIM, MATX, Horizon (container); GASS, LPG, NVGS, GLNG, GMLP, GLOG, GLOP, HMLP, DLNG, FLNG, CLCO, Teekay LNG (gas);
  SMHI, CKH, CDLR, HOS, TDW, Hermitage (offshore); cruise lines; KEX, Rand, ACL, Commercial Barge (barges and lakes); Odyssey, Caspian Services, Brookfield (other).
- Bond issuers or never listed in New York: CalPetro, Golden State Petroleum, American Petroleum Tankers, United Maritime Group, Petrogress and shell companies. From memory.
- Gone before January 2012, from memory: Arlington, OceanFreight, Omega Navigation, Crude Carriers, General Maritime (first company), Britannia Bulk and other old 4412 registrants.
