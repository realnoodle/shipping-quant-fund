// Runs before every shell command of the risk officer. Exit code 2 refuses the command.
// Only the limit check and the tests are allowed, with plain file names, so it cannot edit the limits through the shell.
const allowed = c => /^node (--test|scripts\/check-limits\.js)( [A-Za-z0-9_][A-Za-z0-9_./-]*)*$/.test(c) && !c.includes("..");

if (require.main === module) {
  let command;
  try { command = JSON.parse(require("fs").readFileSync(0, "utf8")).tool_input.command; } catch { /* refused below */ }
  if (typeof command !== "string" || !allowed(command)) {
    console.error("Refused: the risk officer may only run the limit check and the tests.");
    process.exit(2);
  }
}
module.exports = { allowed };
