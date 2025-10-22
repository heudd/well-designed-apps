import type { ShortPokemon } from "@/types/pokemon";
import { use, type ReactNode } from "react";

export interface PokemonListProps {
  promise: Promise<ShortPokemon[]>
  children: (pokemon: ShortPokemon[]) => ReactNode
}

export default function PokemonList({ promise, children }: Readonly<PokemonListProps>) {
  const pokemons = use(promise);

  return children(pokemons)
}