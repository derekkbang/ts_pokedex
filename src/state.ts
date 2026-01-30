import { createInterface, type Interface } from "readline";
import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { commandMap, commandMapb } from './command_map.js';
import { PokeAPI, Pokemon } from './pokeapi.js';
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
import { stringify } from "querystring";


export type State = {

    rl: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    pokedex: Record<string, Pokemon>;
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
    let initializedState =
    {
        rl: createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: 'Pokedex > ',
        }),
        commands: getCommands(),
        pokeAPI: new PokeAPI(),
        nextLocationsURL: "https://pokeapi.co/api/v2/location-area/",
        prevLocationsURL: null,
        pokedex : {},
    }

    return initializedState;


}

export function getCommands(): Record<string, CLICommand> {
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
