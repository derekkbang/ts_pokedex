// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { State, initState } from "./state.js";

function main() {
  let replState = initState();
  startREPL(replState);
}

main();