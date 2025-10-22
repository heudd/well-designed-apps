import { Suspense, useState, type ChangeEvent } from 'react';
import { useLoaderData, Link } from 'react-router';

import PokemonList from '@/components/pokemon-list';
import PokeballIcon from '@/components/pokeball-icon';
import SearchIcon from '@/components/search-icon';
import ResponsiveImage from '@/components/responsive-image';
import PokemonGridSkeleton from '@/components/pokemon-grid-skeleton';

import type { Services } from '@/services';
import type { ShortPokemon } from '@/types/pokemon';

interface PokemonsHomeLoaderData {
  searchPokemons: Services['searchPokemons']
}

const Home = () => {
  const { searchPokemons } = useLoaderData<PokemonsHomeLoaderData>();

  const [promise, setPromise] = useState<Promise<ShortPokemon[]>>(() => searchPokemons(''));

  const handleSearch = async (event: ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    const promise = searchPokemons(query);
    setPromise(promise);
  };

  return (
    <div className="min-h-screen bg-red-500 flex flex-col">
      <header className="bg-red-500 p-6 space-y-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-8 h-8">
              <PokeballIcon />
            </div>
          </div>
          <h1 className="text-xl font-bold text-white">Pokédex</h1>
        </div>

        <label className="input input-bordered flex items-center gap-2 bg-white">
          <SearchIcon />
          <input
            type="text"
            className="grow text-gray-900 placeholder-gray-500"
            placeholder="Search Pokémon"
            onChange={handleSearch}
          />
        </label>
      </header>

      <main className="bg-white flex-1 rounded-t-3xl p-4 mx-1 relative">
        <Suspense fallback={<PokemonGridSkeleton />}>
          <PokemonList promise={promise}>
            {(pokemons) => (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                {pokemons.map(({ id, images, name, slug }) => (
                  <Link key={id} to={`/${slug}`} className="block">
                    <div className="card bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200 hover:border-gray-300">
                      <div className="card-body items-end text-center px-4 pt-4 pb-2">
                        <span className="text-xs text-gray-500 font-mono">#{id.toString().padStart(3, '0')}</span>
                      </div>
                      <figure className="px-6">
                        <ResponsiveImage.Picture className="w-24 h-24">
                          {images.map((image, index) => (
                            <ResponsiveImage.Source
                              key={index}
                              srcSet={image.src}
                              media={image.media}
                            />
                          ))}
                          <ResponsiveImage.Image
                            src={images[0]?.src || ''}
                            alt={images[0]?.alt || name}
                            className="w-24 h-24 object-contain"
                          />
                        </ResponsiveImage.Picture>
                      </figure>
                      <div className="card-body items-center text-center px-4 pt-2 pb-4">
                        <h3 className="card-title text-sm font-medium text-gray-900 capitalize">{name}</h3>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </PokemonList>
        </Suspense>
      </main>
    </div>
  );
};

export default Home;
