import { tv, type VariantProps } from 'tailwind-variants/lite';

const statProgressBar = tv({
  base: 'h-1.5 rounded-full transition-all duration-300',
  variants: {
    type: {
      fire: 'bg-fire',
      fighting: 'bg-fighting',
      rock: 'bg-rock',
      psychic: 'bg-psychic',
      grass: 'bg-grass',
      electric: 'bg-electric',
      water: 'bg-water',
      poison: 'bg-poison',
      flying: 'bg-flying',
      bug: 'bg-bug',
      normal: 'bg-normal',
      ground: 'bg-ground',
      fairy: 'bg-fairy',
      ice: 'bg-ice',
      dragon: 'bg-dragon',
      dark: 'bg-dark',
      ghost: 'bg-ghost',
      steel: 'bg-steel',
    },
  },
  defaultVariants: {
    type: 'fire',
  },
});

interface StatProgressBarProps extends VariantProps<typeof statProgressBar> {
  value: number;
  maxValue?: number;
  className?: string;
}

function StatProgressBar({ type, value, maxValue = 255, className }: StatProgressBarProps) {
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <div className="w-full bg-gray-200 rounded-full h-1.5">
      <div
        className={statProgressBar({ type, className })}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

export default StatProgressBar;
