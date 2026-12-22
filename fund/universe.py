"""New York tickers per segment. test/universe.test.js compares SEGMENTS with engine/universe.js, so keep both plain lists."""
SEGMENTS = {
    "tankers": ["FRO", "DHT", "INSW", "STNG", "TNK", "NAT", "TRMD"],
    "dryBulk": ["SBLK", "GNK", "DSX", "SB", "PANL"],
}
# The four most traded of each, by average dollar volume over the 30 days to 22 December 2026.
BASKET = {
    "tankers": ["FRO", "DHT", "INSW", "STNG"],
    "dryBulk": ["SBLK", "GNK", "SB", "PANL"],
}
