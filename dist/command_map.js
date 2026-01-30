export async function commandMap(state) {
    const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    for (const loc of locations.results) {
        console.log(loc.name);
    }
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
}
;
export async function commandMapb(state) {
    if (state.prevLocationsURL == null) {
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
}
;
