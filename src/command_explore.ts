import { State } from './state.js';
import { PokeAPI } from './pokeapi.js';

export async function commandExplore(state: State, ...args: string[]) : Promise<void>
{
    console.log(`Exploring ${args[0]}...`);
    const location = await state.pokeAPI.fetchLocation(args[0]);
    if (args[0] == undefined) {
        console.log("Location does not exist...");
        return;
    }
    for (const pokemon_encounter of location.pokemon_encounters) {
    console.log(`- ${pokemon_encounter.pokemon.name}`);
    }
    return;
};