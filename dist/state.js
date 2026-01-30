import { createInterface } from "readline";
import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { commandMap, commandMapb } from './command_map.js';
import { PokeAPI } from './pokeapi.js';
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export function initState() {
    let initializedState = {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: 'Pokedex > ',
        }),
        commands: getCommands(),
        pokeAPI: new PokeAPI(),
        nextLocationsURL: "https://pokeapi.co/api/v2/location-area/",
        prevLocationsURL: null,
        pokedex: {},
    };
    return initializedState;
}
export function getCommands() {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the next 20 areas",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the previous 20 areas",
            callback: commandMapb,
        },
        explore: {
            name: "explore <location_name>",
            description: "Lists all nearby Pokemon",
            callback: commandExplore,
        },
        catch: {
            name: "catch <pokemon>",
            description: "Throw a Pokeball at the Pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect <pokemon>",
            description: "Inspect the Pokemon's statistics",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Display all caught Pokemon",
            callback: commandPokedex,
        },
        // can add more commands here
    };
}
