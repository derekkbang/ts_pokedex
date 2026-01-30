export async function commandPokedex(state) {
    console.log("Your Pokedex:");
    for (const pokemon in state.pokedex) {
        console.log(`   - ${[pokemon]}`);
        //console.log(`   - ${state.pokedex[pokemon]}`);
    }
    return;
}
;
