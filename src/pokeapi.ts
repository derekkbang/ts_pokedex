import {Cache} from './pokecache.js';

export class PokeAPI {
  pokeCache: Cache;
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor(interval: number = 10000) {
    this.pokeCache = new Cache(interval);
  }

  async fetchLocations(pageURL?: string| null): Promise<ShallowLocations> {

    const url = pageURL ?? "https://pokeapi.co/api/v2/location-area/";
    let currentPage = this.pokeCache.get(url) as ShallowLocations;
    if (currentPage != undefined){
      return currentPage;
    }


    const request = new Request(url);
    const response = await fetch(request);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const data = await response.json() as ShallowLocations;

    this.pokeCache.add(url, data);



    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `https://pokeapi.co/api/v2/location-area/${locationName}`;

    let currentPage = this.pokeCache.get(url) as Location;
    if (currentPage != undefined){
      return currentPage;
    }
    
    const request = new Request(url);
    const response = await fetch(request);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const data = await response.json() as Location;

    this.pokeCache.add(url, data)

    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}/`;

    let currentPage = this.pokeCache.get(url) as Pokemon;
    if (currentPage != undefined){
      return currentPage;
    }
    
    const request = new Request(url);
    const response = await fetch(request);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const data = await response.json() as Pokemon;

    this.pokeCache.add(url, data)

    return data;
  }
  async fetchPokemonSpecies(pokemonName: string): Promise<PokemonSpecies> {
    const url = `https://pokeapi.co/api/v2/pokemon-species/${pokemonName}/`;

    let currentPage = this.pokeCache.get(url) as PokemonSpecies;
    if (currentPage != undefined){
      return currentPage;
    }
    
    const request = new Request(url);
    const response = await fetch(request);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const data = await response.json() as PokemonSpecies;

    this.pokeCache.add(url, data)

    return data;
  }
}




export type ShallowLocations = {
  count: number;
  next: string |null;
  previous: string|null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  id: number;
  name: string;
  location: {
    name: string;
    url: string;
  };
  pokemon_encounters: {
    pokemon: Pokemon
  }[];
};

export type Pokemon = {
    id: number;
    name: string;
    height: number;
    weight: number;
    base_experience: number;
    stats: {
      base_stat: number
      stat: {
        name: string;
      };
    }[];

    types: {
      type: {
        name: string;
      };
    }[];

    species: PokemonSpecies;

};
export type PokemonSpecies = {
  capture_rate: number;
};