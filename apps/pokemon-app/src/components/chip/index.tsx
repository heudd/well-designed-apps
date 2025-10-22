import { tv, type VariantProps } from 'tailwind-variants/lite';
import type { ReactNode } from 'react';

const chip = tv({
  base: 'badge badge-lg px-4 py-2 text-white font-semibold',
  variants: {
    type: {
      grass: 'bg-green-500',
      poison: 'bg-purple-500',
      fire: 'bg-red-500',
      water: 'bg-blue-500',
      electric: 'bg-yellow-500',
      flying: 'bg-indigo-400',
      bug: 'bg-green-400',
      normal: 'bg-gray-400',
      fighting: 'bg-red-700',
      psychic: 'bg-pink-500',
      rock: 'bg-yellow-800',
      ghost: 'bg-purple-700',
      ice: 'bg-blue-300',
      dragon: 'bg-purple-600',
      dark: 'bg-gray-800',
      steel: 'bg-gray-500',
      fairy: 'bg-pink-300',
    },
  },
  defaultVariants: {
    type: 'normal',
  },
});

interface ChipProps extends VariantProps<typeof chip> {
  children: ReactNode;
  className?: string;
}

function Chip({ type, children, className }: ChipProps) {
  return (
    <span className={chip({ type, className })}>
      {children}
    </span>
  );
}

export default Chip;
