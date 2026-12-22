// The only Saxo address the fund may use is the simulation. Pass every Saxo address through this check, and do not follow redirects.
const SAXO_SIMULATION = "https://gateway.saxobank.com/sim/openapi/";
function checkSaxoAddress(address) {
  const refuse = why => { throw new Error(`Refused: ${why}`); }, sim = new URL(SAXO_SIMULATION);
  let u;
  try { u = new URL(address); } catch { refuse("not a complete web address"); }
  if (u.origin !== sim.origin || u.username || u.password || !u.pathname.startsWith(sim.pathname)) refuse("only Saxo's simulation address may be used");
  if (u.pathname.includes("%")) refuse("encoded characters could hide another address"); // such as ..%2f
  return u.href;
}
if (typeof module !== "undefined") module.exports = { SAXO_SIMULATION, checkSaxoAddress };
