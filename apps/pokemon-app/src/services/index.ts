import type { Client } from "openapi-fetch";

import type { DetailPokemon, ShortPokemon } from "@/types/pokemon";
import type { paths } from "@/types/schema";

interface SearchOptions {
  limit?: number;
  offset?: number;
  sortBy?: 'name' | 'id';
}

export interface Services {
  searchPokemons(query?: string, options?: SearchOptions): Promise<ShortPokemon[]>

  getPokemon(pokemonSlug: string): Promise<DetailPokemon>

  getPreviousPokemon(pokemonSlug: string): Promise<DetailPokemon | null>

  getNextPokemon(pokemonSlug: string): Promise<DetailPokemon | null>


  // EXtra dependencies 
  client: Client<paths>;

  searchPokemonsOriginal(query?: string, options?: SearchOptions): Promise<ShortPokemon[]>;

  getPokemonOriginal(pokemonSlug: string): Promise<DetailPokemon>;
}
