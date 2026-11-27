import { cn } from '@/lib/utils';
import type { PlaceholderPreset } from '@/types';

export interface PlaceholderImageProps {
  label: string;
  preset?: PlaceholderPreset;
  width?: number;
  height?: number;
  alt?: string;
  aspectRatio?: '16/9' | '4/3' | '3/4' | '1/1' | '21/9';
  fill?: boolean;
  priority?: boolean;
  className?: string;
}

const presetGradients: Record<PlaceholderPreset, string> = {
  earth:
    'linear-gradient(135deg, var(--color-earth-start) 0%, var(--color-earth-end) 100%)',
  highland:
    'linear-gradient(135deg, var(--color-highland-start) 0%, var(--color-highland-end) 100%)',
  ember:
    'linear-gradient(135deg, var(--color-ember-start) 0%, var(--color-ember-end) 100%)',
};

export function PlaceholderImage({
  label,
  preset = 'earth',
  width,
  height,
  alt,
  fill = false,
  className,
}: PlaceholderImageProps) {
  const formattedLabel = label.startsWith('[PHOTO:')
    ? label
    : `[PHOTO: ${label}]`;

  const inlineDimensions =
    !fill && width && height
      ? {
          width: typeof width === 'number' ? `${width}px` : width,
          height: typeof height === 'number' ? `${height}px` : height,
        }
      : undefined;

  return (
    <div
      role="img"
      aria-label={alt || label}
      data-preset={preset}
      className={cn(
        'relative flex items-end justify-start p-4 border border-ink/10',
        fill ? 'w-full h-full overflow-hidden' : 'w-full',
        className
      )}
      style={{
        backgroundImage: presetGradients[preset],
        ...inlineDimensions,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
      />
      <span className="relative z-10 inline-flex items-center rounded-[2px] border border-parchment/25 bg-ink/85 px-2.5 py-1 text-xs font-medium tracking-wide text-parchment">
        {formattedLabel}
      </span>
    </div>
  );
}
