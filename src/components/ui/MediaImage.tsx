import Image from 'next/image';
import {
  PlaceholderImage,
  type PlaceholderImageProps,
} from '@/components/ui/PlaceholderImage';
import { getMedia } from '@/content/media';
import { cn } from '@/lib/utils';
import type { MediaEntry } from '@/types';

export interface MediaImageProps extends PlaceholderImageProps {
  sizes: string;
}

function resolveLocalPhoto(label: string): MediaEntry | undefined {
  const entry = getMedia(label);
  if (!entry || !entry.src.startsWith('/images/')) {
    return undefined;
  }
  return entry;
}

export function MediaImage({
  label,
  preset = 'earth',
  width,
  height,
  alt,
  aspectRatio = '4/3',
  fill = false,
  priority = false,
  sizes,
  className,
}: MediaImageProps) {
  const media = resolveLocalPhoto(label);

  if (!media) {
    return (
      <PlaceholderImage
        label={label}
        preset={preset}
        width={width}
        height={height}
        alt={alt}
        aspectRatio={aspectRatio}
        fill={fill}
        priority={priority}
        className={className}
      />
    );
  }

  const inlineDimensions =
    !fill && width && height
      ? {
          width: `${width}px`,
          height: `${height}px`,
        }
      : undefined;

  return (
    <div
      className={cn(
        'relative border border-ink/10',
        fill ? 'w-full h-full overflow-hidden' : 'w-full',
        className
      )}
      style={inlineDimensions}
    >
      {fill ? (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain"
          style={{ objectPosition: media.focalPoint ?? 'center' }}
        />
      ) : (
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          priority={priority}
          className="w-full h-auto block"
        />
      )}
    </div>
  );
}
