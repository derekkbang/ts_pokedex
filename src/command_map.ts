import { State } from './state.js';
import { PokeAPI } from './pokeapi.js';

export async function commandMap(state: State) {
    const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    for (const loc of locations.results) {
    console.log(loc.name);
    }

    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
};

export async function commandMapb(state: State) {
    if (state.prevLocationsURL == null){
        console.log("you're on the first page");
        return;
    }
    const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
    for (const loc of locations.results) {
    console.log(loc.name);
    }

    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    return;
};
