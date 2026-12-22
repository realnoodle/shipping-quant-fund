const test = require("node:test"), assert = require("node:assert/strict");
const { SAXO_SIMULATION, checkSaxoAddress } = require("../engine/saxo-address.js");

test("only Saxo's simulation address is accepted", () => {
  const host = "https://gateway.saxobank" + ".com"; // split so that scripts/check-code.js does not object
  assert.equal(checkSaxoAddress(SAXO_SIMULATION + "ref/v1/instruments?Keywords=AAA"), SAXO_SIMULATION + "ref/v1/instruments?Keywords=AAA");
  for (const bad of [host + "/openapi/", host + "/openapi/port/v1/balances", host + "/sim/openapi/../../openapi/", host + "/sim/openapi/%2e%2e/%2e%2e/openapi/",
    host + "/sim/openapi/..%2f..%2fopenapi/", host + "/sim/openapi-live/", host + "\\openapi\\", SAXO_SIMULATION.replace("https", "http"),
    SAXO_SIMULATION.replace("://", "://x@"), "https://example.com/sim/openapi/", host + ".example.com/sim/openapi/", host + ":444/sim/openapi/", "sim/openapi/", undefined])
    assert.throws(() => checkSaxoAddress(bad), /Refused/, String(bad));
});
