import type { DetailPokemon, ShortPokemon } from "@/types/pokemon";
import { useLoaderData, Link } from "react-router";

import ResponsiveImage from "@/components/responsive-image";
import StatProgressBar from "@/components/stat-progress-bar";
import Chip from "@/components/chip";
import PokemonBackground from "@/components/pokemon-background";

interface PokemonDetailLoaderData {
  pokemon: DetailPokemon
  previousPokemon?: ShortPokemon
  nextPokemon?: ShortPokemon
}

export default function PokemonDetail() {
  const { pokemon, previousPokemon, nextPokemon } = useLoaderData<PokemonDetailLoaderData>();


  return (
    <PokemonBackground type={pokemon.types[0] as any}>
      <div className="flex items-center justify-between p-4 text-white">
        <Link to="/" className="btn btn-ghost btn-circle">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className="text-xl font-bold capitalize">{pokemon.name}</h1>
        <span className="text-sm font-semibold">#{pokemon.id.toString().padStart(3, '0')}</span>
      </div>

      <div className="relative flex justify-center items-center px-8 py-4">
        {previousPokemon && (
          <Link to={`/${previousPokemon.slug}`} className="btn btn-ghost btn-circle text-white absolute left-4 z-10">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
        )}

        <div className="w-48 h-48 flex items-center justify-center">
          <ResponsiveImage.Picture className="w-full h-full">
            {pokemon.images.map((image, index) => (
              <ResponsiveImage.Source
                key={index}
                srcSet={image.src}
                media={image.media}
              />
            ))}
            <ResponsiveImage.Image
              src={pokemon.images[0]?.src || ''}
              alt={pokemon.images[0]?.alt || pokemon.name}
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </ResponsiveImage.Picture>
        </div>

        {nextPokemon && (
          <Link to={`/${nextPokemon.slug}`} className="btn btn-ghost btn-circle text-white absolute right-4 z-10">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        )}
      </div>

      <div className="bg-white rounded-3xl mt-4 m-1 min-h-96 relative z-20">
        <div className="p-6 pt-8">
          <div className="flex gap-2 justify-center mb-6">
            {pokemon.types.map((type) => (
              <Chip key={type} type={type as any}>
                {type}
              </Chip>
            ))}
          </div>

          <div className="text-center mb-8">
            <h2 className="text-lg font-bold text-green-500 mb-6">About</h2>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <svg className="w-5 h-5 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold text-gray-800">{pokemon.attributes.weight}</span>
                </div>
                <span className="text-xs text-gray-500">Weight</span>
              </div>

              <div className="text-center border-l border-r border-gray-200">
                <div className="flex items-center justify-center mb-2">
                  <svg className="w-5 h-5 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 6.707 6.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold text-gray-800">{pokemon.attributes.height}</span>
                </div>
                <span className="text-xs text-gray-500">Height</span>
              </div>

              <div className="text-center">
                <div className="mb-2">
                  {pokemon.attributes.moves.map((move, index) => (
                    <div key={index} className="font-semibold text-gray-800 capitalize">
                      {move}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-gray-500">Moves</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed px-4">
              {pokemon.description}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-green-500 mb-6 text-center">Base Stats</h3>
            <div className="space-y-3">
              {pokemon.stats.map((stat) => {
                const type = pokemon.types[0];
                return (
                  <div key={stat.label} className="flex items-center gap-3">
                    <div className="w-12 text-left">
                      <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">{stat.label}</span>
                    </div>
                    <div className="w-10 text-right">
                      <span className="text-sm font-bold text-gray-800">{stat.value}</span>
                    </div>
                    <div className="flex-1 px-2">
                      <StatProgressBar
                        type={type as any}
                        value={stat.value}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </PokemonBackground>
  )

}