import { State } from './state.js';
import { PokeAPI } from './pokeapi.js';

export async function commandInspect(state: State, ...args: string[]) : Promise<void>
{
   
    try {
        const pokemon = state.pokedex[args[0]];
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log(`Stats:`);
        for (const baseStat of pokemon.stats) {
            console.log(`   -${baseStat.stat.name}: ${baseStat.base_stat}`);
        }
        console.log(`Types:`);
        for (const type of pokemon.types) {
            console.log(`   - ${type.type.name}`);
        }

        return;
    }
    catch {
        console.log("you have not caught that pokemon");
    }
};