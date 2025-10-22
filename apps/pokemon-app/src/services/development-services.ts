import { PrimitiveContainer } from "@computerwwwizards/dependency-injection";
import type { Services } from ".";

const container = new PrimitiveContainer<Services>();

container
  .bindTo('searchPokemons', () => {
    return async (_query?: string) => {
      return [
        {
          id: '#001',
          name: 'Bulbasaur',
          slug: 'bulbasaur',
          images: [
            {
              alt: 'Bulbasaur',
              src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/1.png',
              media: '(max-width: 767px)'
            }
          ]
        },
        {
          id: '#002',
          name: 'Ivysaur',
          slug: 'ivysaur',
          images: [
            {
              alt: 'Ivysaur',
              src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/2.png',
              media: '(max-width: 767px)'
            }
          ]
        },
        {
          id: '#003',
          name: 'Venusaur',
          slug: 'venusaur',
          images: [
            {
              alt: 'Venusaur',
              src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/3.png',
              media: '(max-width: 767px)'
            }
          ]
        }
      ]
    }
  })
  .bindTo('getPokemon', () => {
    return async (_pokemonName: string) => {
      return {
        id: '1',
        name: 'Bulbasaur',
        slug: 'bulbasaur',
        description: 'Bulbasaur is a Grass/Poison type',
        attributes: {
          height: '7',
          weight: '69',
          moves: ['Tackle', 'Vine Whip', 'Razor Leaf']
        },
        images: [
          {
            alt: 'Bulbasaur',
            src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/1.png',
            media: '(max-width: 767px)'
          }
        ],
        stats: [
          { label: 'HP', value: 45 },
          { label: 'Attack', value: 49 },
          { label: 'Defense', value: 49 },
        ],
        types: ['grass', 'poison'],
      }
    }
  })
  .bindTo('getPreviousPokemon', () => {
    return async (_pokemonName: string) => {
      return {
        id: '150',
        name: 'Mewtwo',
        slug: 'mewtwo',
        description: 'Mewtwo is a Psychic-type Legendary Pokémon',
        attributes: {
          height: '2.0 m',
          weight: '122.0 kg',
          moves: ['Psychic', 'Shadow Ball', 'Aura Sphere', 'Thunder']
        },
        images: [
          {
            alt: 'Mewtwo',
            src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/150.png',
            media: '(max-width: 767px)'
          }
        ],
        stats: [
          { label: 'HP', value: 106 },
          { label: 'Attack', value: 110 },
          { label: 'Defense', value: 90 },
          { label: 'Special Attack', value: 154 },
          { label: 'Special Defense', value: 90 },
          { label: 'Speed', value: 130 }
        ],
        types: ['psychic'],
      }
    }
  })
  .bindTo('getNextPokemon', () => {
    return async (_pokemonName: string) => {
      return {
        id: '25',
        name: 'Pikachu',
        slug: 'pikachu',
        description: 'Pikachu is an Electric-type Pokémon',
        attributes: {
          height: '0.4 m',
          weight: '6.0 kg',
          moves: ['Thunderbolt', 'Quick Attack', 'Iron Tail', 'Thunder']
        },
        images: [
          {
            alt: 'Pikachu',
            src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/25.png',
            media: '(max-width: 767px)'
          }
        ],
        stats: [
          { label: 'HP', value: 35 },
          { label: 'Attack', value: 55 },
          { label: 'Defense', value: 40 },
          { label: 'Special Attack', value: 50 },
          { label: 'Special Defense', value: 50 },
          { label: 'Speed', value: 90 }
        ],
        types: ['electric'],
      }
    }
  })




export default container;