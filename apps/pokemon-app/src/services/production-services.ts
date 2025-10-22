import { PrimitiveContainer } from "@computerwwwizards/dependency-injection";
import createClient, { type Client } from "openapi-fetch";

import type { Services } from ".";
import type { paths } from "@/types/schema";
import type { DetailPokemon, ShortPokemon } from "@/types/pokemon";

const container = new PrimitiveContainer<Services>();

export function createSearchPokemons(
  client: Client<paths>,
): Services['searchPokemons'] {
  return async (query, options) => {
    const { data } = await client.GET('/api/v2/pokemon/', {
      params: {
        query: {
          q: query,
          limit: options?.limit || 20,
          offset: options?.offset || 0,
        },
      },
    });

    async function getShortPokemon(pokemon: any) {
      const id = pokemon.url.split('/').filter(Boolean).pop() || '';

      const { data: pokemonData } = await client.GET('/api/v2/pokemon/{id}/', {
        params: { path: { id } },
      });

      return {
        id,
        name: pokemon.name,
        slug: pokemon.name,
        images: [
          {
            src: pokemonData!.sprites.front_default || '',
            media: '(min-width: 0px)',
            alt: pokemon.name,
          },
        ],
      };
    }

    const filteredResults = data?.results?.filter(pokemon =>
      !query || pokemon.name.toLowerCase().includes(query.toLowerCase())
    ) || [];

    const shortPokemons = await Promise.all(filteredResults.map(getShortPokemon));

    function sortShortPokemons(pokemons: any[], sortBy: 'name' | 'id') {
      if (sortBy === 'name') {
        pokemons.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortBy === 'id') {
        pokemons.sort((a, b) => parseInt(a.id) - parseInt(b.id));
      }
    }

    if (options?.sortBy) sortShortPokemons(shortPokemons, options.sortBy);

    return shortPokemons;
  }
}

export function createSearchProxyCache(
  searchPokemons: Services['searchPokemons'],
): Services['searchPokemons'] {
  const cache = new Map<string, ShortPokemon[]>();
  return async (query, options) => {
    const cacheKey = JSON.stringify({ query, options });
    const cachedResult = cache.get(cacheKey);

    if (cachedResult) return cachedResult;

    const result = await searchPokemons(query, options);
    cache.set(cacheKey, result);
    return result;
  };
}

export function createGetPokemon(
  client: Client<paths>,
): Services['getPokemon'] {
  return async (pokemonId) => {
    const { data: pokemonData } = await client.GET('/api/v2/pokemon/{id}/', {
      params: { path: { id: pokemonId } },
    });

    const { data: speciesData } = await client.GET('/api/v2/pokemon-species/{id}/', {
      params: { path: { id: pokemonId } },
    });

    const description = speciesData?.flavor_text_entries
      ?.find(entry => entry.language.name === 'en')?.flavor_text
      ?.replace(/\f/g, ' ') || 'No description available';

    return {
      id: pokemonData!.id.toString(),
      slug: pokemonData!.name,
      name: pokemonData!.name,
      images: [
        {
          src: pokemonData!.sprites.front_default || '',
          media: '(min-width: 0px)',
          alt: pokemonData!.name,
        },
      ],
      types: pokemonData!.types.map(type => type.type.name),
      attributes: {
        weight: `${(pokemonData!.weight || 0) / 10} kg`,
        height: `${(pokemonData!.height || 0) / 10} m`,
        moves: pokemonData!.moves.slice(0, 4).map(move => move.move.name),
      },
      description,
      stats: pokemonData!.stats.map(stat => ({
        label: stat.stat.name.replace('-', ' '),
        value: stat.base_stat,
      })),
    };
  };

}

export function createGetPokemonProxyCache(
  getPokemon: Services['getPokemon'],
): Services['getPokemon'] {
  const cache = new Map<string, DetailPokemon>();
  return async (pokemonId) => {
    const cachedResult = cache.get(pokemonId);

    if (cachedResult) return cachedResult;

    const result = await getPokemon(pokemonId);
    cache.set(pokemonId, result);
    return result;
  };
}

export function createGetPreviousPokemon(
  getPokemon: Services['getPokemon'],
): Services['getPreviousPokemon'] {
  return async (pokemonId) => {
    const currentPokemon = await getPokemon(pokemonId);

    const previousPokemonId = (parseInt(currentPokemon.id) - 1)

    if (previousPokemonId <= 0) return null;

    return await getPokemon(previousPokemonId.toString());
  };
}

export function createGetNextPokemon(
  getPokemon: Services['getPokemon'],
): Services['getNextPokemon'] {
  return async (pokemonId) => {
    const currentPokemon = await getPokemon(pokemonId);

    const nextPokemonId = (parseInt(currentPokemon.id) + 1);

    return await getPokemon(nextPokemonId.toString());
  };
}

container
  .bindTo('client', () => {
    return createClient({
      baseUrl: 'https://pokeapi.co',
    });
  })
  .bindTo('searchPokemonsOriginal', (context) => {
    const client = context.get('client')
    return createSearchPokemons(client!);
  })
  .bindTo('searchPokemons', (context) => {
    const searchPokemonsOriginal = context.get('searchPokemonsOriginal')!;
    return createSearchProxyCache(searchPokemonsOriginal);
  })
  .bindTo('getPokemonOriginal', (context) => {
    const client = context.get('client')
    return createGetPokemon(client!);
  })
  .bindTo('getPokemon', (context) => {
    const getPokemonOriginal = context.get('getPokemonOriginal')!;
    return createGetPokemonProxyCache(getPokemonOriginal);
  })
  .bindTo('getPreviousPokemon', (context) => {
    const getPokemon = context.get('getPokemon')!;
    return createGetPreviousPokemon(getPokemon);
  })
  .bindTo('getNextPokemon', (context) => {
    const getPokemon = context.get('getPokemon')!;
    return createGetNextPokemon(getPokemon);
  });

export default container;