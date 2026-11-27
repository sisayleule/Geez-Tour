import { cn } from '@/lib/utils';

const GEEZ_NUMERALS = [
  '፩',
  '፪',
  '፫',
  '፬',
  '፭',
  '፮',
  '፯',
  '፰',
  '፱',
  '፲',
] as const;

export type GeezNumeralValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface GeezNumeralProps {
  value: GeezNumeralValue;
  className?: string;
}

export function GeezNumeral({ value, className }: GeezNumeralProps) {
  const glyph = GEEZ_NUMERALS[value - 1] ?? GEEZ_NUMERALS[0];

  return (
    <span
      aria-hidden="true"
      className={cn('font-geez select-none leading-none', className)}
    >
      {glyph}
    </span>
  );
}
