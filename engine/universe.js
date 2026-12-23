// What the macro board follows. Segments use the New York listings, so no company counts twice.
const SEGMENTS = {
  tankers: { label: "Tankers", members: ["FRO", "DHT", "INSW", "STNG", "TNK", "NAT", "TRMD"], freight: "BWET" },
  dryBulk: { label: "Dry bulk", members: ["SBLK", "GNK", "DSX", "SB", "PANL"], freight: "BDRY" },
  containers: { label: "Containers", members: ["ZIM", "DAC", "GSL", "CMRE"] },
  gas: { label: "Gas", members: ["BWLP", "LPG", "FLNG"] },
};
// Oslo listings, in kroner. They are downloaded but are not segment members. sameAs names the New York listing of the same company.
const OSLO = [
  { id: "FRO.OL", segment: "tankers", sameAs: "FRO" }, { id: "HAFNI.OL", segment: "tankers" }, { id: "OET.OL", segment: "tankers" },
  { id: "2020.OL", segment: "dryBulk" }, { id: "HSHP.OL", segment: "dryBulk" },
  { id: "MPCC.OL", segment: "containers" }, { id: "BWLPG.OL", segment: "gas", sameAs: "BWLP" },
];
// Earlier prices are dropped, because the share hardly traded there: its price stood still on many days.
const STARTS = { BWLP: "2024-04-29", TRMD: "2020-05-01", "MPCC.OL": "2018-01-01", "OET.OL": "2019-03-01" };
// Days that Yahoo Finance lacks and that we accept. They are listed at each download but do not count as problems.
const KNOWN_GAPS = { "BZ=F": ["2016-10-10", "2016-11-11"], "HG=F": ["2016-10-10", "2016-11-11", "2018-01-29"], "TIO=F": ["2016-10-10", "2016-11-11"],
  "HO=F": ["2016-10-10", "2016-11-11"], "DX-Y.NYB": ["2016-10-10", "2016-11-11"], "^TNX": ["2016-11-11"], "OET.OL": ["2019-04-05"],
  "NOK=X": ["2017-07-11", "2017-11-16", "2019-05-22", "2025-04-21"] };
// diff: true means changes are measured in points, not per cent.
const FORCES = [
  { id: "BZ=F", group: "Cargo", label: "Brent oil", unit: "$ a barrel" },
  { id: "HG=F", group: "Cargo", label: "Copper", unit: "$ a pound" },
  { id: "TIO=F", group: "Cargo", label: "Iron ore", unit: "$ a tonne" },
  { id: "FXI", group: "Cargo", label: "Chinese shares", unit: "$, fund FXI" },
  { id: "BWET", group: "Freight rates", label: "Tanker freight", unit: "$, fund BWET" },
  { id: "BDRY", group: "Freight rates", label: "Dry bulk freight", unit: "$, fund BDRY" },
  { id: "HO=F", group: "Costs", label: "Diesel, standing in for ship fuel", unit: "$ a gallon" },
  { id: "^TNX", group: "Costs", label: "US 10-year interest rate", unit: "%", diff: true },
  { id: "DX-Y.NYB", group: "Costs", label: "US dollar", unit: "index" },
  { id: "SPY", group: "Market mood", label: "US shares", unit: "$, fund SPY" },
  { id: "^VIX", group: "Market mood", label: "Fear in US shares (VIX)", unit: "points", diff: true },
  { id: "^OVX", group: "Market mood", label: "Fear in oil (OVX)", unit: "points", diff: true },
];
const STRAITS = ["Strait of Hormuz", "Suez Canal", "Bab el-Mandeb Strait", "Panama Canal", "Cape of Good Hope"];
const SHORTS = { NO0010791353: "MPC Container Ships", SGXZ69436764: "BW LPG", BMG4660A1036: "Himalaya Shipping",
  SGXZ53070850: "Hafnia", NO0011082075: "Höegh Autoliners", NO0010571680: "Wallenius Wilhelmsen" };
// Ships on order as a share of the fleet, copied by hand from BIMCO's figures as reported by the linked page. No free data feed was found.
const ORDERS = [
  { label: "Containers", share: 0.46, date: "December 2026", source: "https://container-news.com/bimco-warns-of-significant-container-shipping-oversupply-in-2027-and-2028/" },
  { label: "LNG carriers", share: 0.40, date: "March 2026", source: "https://gcaptain.com/global-ship-order-book-hits-17-year-high-as-tanker-orders-surge" },
  { label: "Crude oil tankers", share: 0.28, date: "November 2026", source: "https://www.spglobal.com/energy/en/news-research/latest-news/refined-products/112626-tanker-rates-face-two-year-decline-regardless-of-middle-east-conflict-bimco" },
  { label: "Fuel tankers", share: 0.22, date: "November 2026", source: "https://www.spglobal.com/energy/en/news-research/latest-news/refined-products/112626-tanker-rates-face-two-year-decline-regardless-of-middle-east-conflict-bimco" },
  { label: "LPG carriers", share: null },
  { label: "Dry bulk", share: null },
];
if (typeof module !== "undefined") module.exports = { SEGMENTS, OSLO, STARTS, KNOWN_GAPS, FORCES, STRAITS, SHORTS, ORDERS };
