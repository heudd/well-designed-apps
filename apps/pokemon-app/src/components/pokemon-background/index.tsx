import { tv, type VariantProps } from 'tailwind-variants/lite'
import type { ReactNode } from 'react'

const pokemonBackground = tv({
  base: 'min-h-screen bg-gradient-to-b relative',
  variants: {
    type: {
      normal: 'from-gray-400 to-gray-500',
      fire: 'from-red-400 to-red-500',
      water: 'from-blue-400 to-blue-500',
      electric: 'from-yellow-400 to-yellow-500',
      grass: 'from-green-400 to-green-500',
      ice: 'from-cyan-400 to-cyan-500',
      fighting: 'from-red-600 to-red-700',
      poison: 'from-purple-400 to-purple-500',
      ground: 'from-yellow-600 to-amber-600',
      flying: 'from-indigo-400 to-blue-400',
      psychic: 'from-pink-400 to-pink-500',
      bug: 'from-lime-400 to-green-400',
      rock: 'from-yellow-700 to-amber-700',
      ghost: 'from-purple-600 to-indigo-600',
      dragon: 'from-indigo-600 to-purple-600',
      dark: 'from-gray-800 to-gray-900',
      steel: 'from-gray-500 to-slate-500',
      fairy: 'from-pink-300 to-rose-300',
    },
  },
  defaultVariants: {
    type: 'normal',
  },
})

export interface PokemonBackgroundProps extends VariantProps<typeof pokemonBackground> {
  children: ReactNode
  className?: string
}

export default function PokemonBackground({
  type = 'normal',
  children,
  className
}: PokemonBackgroundProps) {
  return (
    <div className={pokemonBackground({ type, className })}>
      {children}
    </div>
  )
}
