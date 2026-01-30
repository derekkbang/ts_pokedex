import { Cache } from './pokecache.js';
export class PokeAPI {
    pokeCache;
    static baseURL = "https://pokeapi.co/api/v2";
    constructor(interval = 10000) {
        this.pokeCache = new Cache(interval);
    }
    async fetchLocations(pageURL) {
        const url = pageURL ?? "https://pokeapi.co/api/v2/location-area/";
        let currentPage = this.pokeCache.get(url);
        if (currentPage != undefined) {
            return currentPage;
        }
        const request = new Request(url);
        const response = await fetch(request);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        this.pokeCache.add(url, data);
        return data;
    }
    async fetchLocation(locationName) {
        const url = `https://pokeapi.co/api/v2/location-area/${locationName}`;
        let currentPage = this.pokeCache.get(url);
        if (currentPage != undefined) {
            return currentPage;
        }
        const request = new Request(url);
        const response = await fetch(request);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        this.pokeCache.add(url, data);
        return data;
    }
    async fetchPokemon(pokemonName) {
        const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}/`;
        let currentPage = this.pokeCache.get(url);
        if (currentPage != undefined) {
            return currentPage;
        }
        const request = new Request(url);
        const response = await fetch(request);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        this.pokeCache.add(url, data);
        return data;
    }
    async fetchPokemonSpecies(pokemonName) {
        const url = `https://pokeapi.co/api/v2/pokemon-species/${pokemonName}/`;
        let currentPage = this.pokeCache.get(url);
        if (currentPage != undefined) {
            return currentPage;
        }
        const request = new Request(url);
        const response = await fetch(request);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        this.pokeCache.add(url, data);
        return data;
    }
}
