import type { Image } from "./utils";

export interface Attributes {
  weight: string;
  height: string;
  moves: string[];
}

export interface Stat {
  label: string;
  value: number;
}

export interface Pokemon {
  id: string;
  images: Image[];
  name: string;
  slug: string;
  types: string[];
  attributes: Attributes;
  description: string;
  stats: Stat[];
}

export interface PokemonLink extends Pick<Pokemon, 'id' | 'name'> { }

export interface ShortPokemon extends Pick<Pokemon, 'id' | 'images' | 'name' | 'slug'> { }

export interface DetailPokemon extends Pick<Pokemon, 'id' | 'images' | 'name' | 'types' | 'attributes' | 'description' | 'stats' | 'slug'> { }
