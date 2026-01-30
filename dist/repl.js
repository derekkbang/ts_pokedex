import { createInterface } from 'readline';
export async function startREPL(state) {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: 'Pokedex > ',
    });
    state.rl.prompt();
    state.rl.on("line", async (line) => {
        const inputArray = cleanInput(line);
        if (inputArray.length == 0) {
            state.rl.prompt();
            return;
        }
        const commandName = inputArray[0];
        const args = inputArray.slice(1);
        const cmd = state.commands[commandName];
        if (!cmd) {
            console.log("Unknown command");
            return;
        }
        try {
            await cmd.callback(state, ...args);
        }
        catch (e) {
            console.log(e.message);
        }
        state.rl.prompt();
    });
}
export function cleanInput(input) {
    const cleanedInput = input.toLocaleLowerCase().trim().split(" ");
    const cleanedRealInput = cleanedInput.filter((ele) => ele.length > 0);
    return cleanedRealInput;
}
