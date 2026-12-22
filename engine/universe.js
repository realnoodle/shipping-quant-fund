// What the macro board follows. Shares are the New York listings. Oslo-only names are used for short positions.
const SEGMENTS = {
  tankers: { label: "Tankers", members: ["FRO", "DHT", "INSW", "STNG", "TNK", "NAT", "TRMD"], freight: "BWET" },
  dryBulk: { label: "Dry bulk", members: ["SBLK", "GNK", "DSX", "SB", "PANL"], freight: "BDRY" },
  containers: { label: "Containers", members: ["ZIM", "DAC", "GSL", "CMRE"] },
  gas: { label: "Gas", members: ["BWLP", "LPG", "FLNG"] },
};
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
if (typeof module !== "undefined") module.exports = { SEGMENTS, FORCES, STRAITS, SHORTS };
