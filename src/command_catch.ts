import { State } from './state.js';
import { PokeAPI } from './pokeapi.js';

export async function commandCatch(state: State, ...args: string[]) : Promise<void>
{
    try {
        console.log(`Throwing a Pokeball at ${args[0]}...`);
        const pokemon = await state.pokeAPI.fetchPokemon(args[0]);
        if (args[0] == undefined) {
            console.log("Pokemon does not exist...");
            return;
        }
        const pokemonSpecies = await state.pokeAPI.fetchPokemonSpecies(args[0]);
        let randomNumber = Math.random();
        let ballModifier = 1.0;
        //lowest base = 36, highest = 635
        //pokemon.base_experience
        if (randomNumber * ballModifier < (pokemonSpecies.capture_rate / 255)) {
            console.log(`- Caught a ${pokemon.name}!`);
            state.pokedex[pokemon.name] = pokemon;
        }
        else {
            console.log(`- Oh no! ${pokemon.name} broke out!`);
        }

        return;
    }
    catch {
        console.log(`${args[0]} does not exist...`);
    }
};