import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, redirect } from "react-router";
import { RouterProvider } from "react-router/dom";

import container from '@/services/production-services'

import Home from '@/pages/home';
import PokemonDetail from '@/pages/pokemon-detail';

import './global.css'

const rootEl = document.getElementById('root');

const router = createBrowserRouter([
  {
    path: "/",
    loader: async () => {
      const searchPokemons = container.get('searchPokemons');

      return {
        searchPokemons,
      }
    },
    element: <Home />,
  },
  {
    path: '/:pokemonName',
    loader: async ({ params }) => {
      const { pokemonName } = params;

      if (!pokemonName) return redirect('/');

      const getPokemon = container.get('getPokemon');
      const getPreviousPokemon = container.get('getPreviousPokemon');
      const getNextPokemon = container.get('getNextPokemon');

      const [pokemon, previousPokemon, nextPokemon] = await Promise.all([
        getPokemon(pokemonName),
        getPreviousPokemon(pokemonName),
        getNextPokemon(pokemonName),
      ]);

      return {
        pokemon,
        previousPokemon,
        nextPokemon,
      }
    },
    element: <PokemonDetail />
  }
]);

if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>,
  );
}
