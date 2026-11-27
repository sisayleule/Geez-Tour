import Link from 'next/link';
import { Chip, MediaImage } from '@/components/ui';
import { destinationsPageContent } from '@/content/destinationsPage';
import type { Destination } from '@/types';

export interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const highlights = destination.highlights.slice(0, 3);
  const { cardLinkPrefix } = destinationsPageContent.list;

  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group flex flex-col rounded-[2px] border border-parchment-deep bg-surface overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-green"
    >
      <MediaImage
        label={destination.imageLabel}
        preset={destination.preset}
        alt={destination.name}
        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 380px"
        className="w-full border-0 border-b border-parchment-deep"
      />
      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <h3 className="font-display text-[24px] leading-[1.2] font-semibold text-ink group-hover:text-green transition-colors">
            {destination.name}
          </h3>
          <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
            {destination.summary}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {highlights.map((highlight) => (
              <Chip
                key={highlight}
                tone="light"
                className="whitespace-normal text-[11px] px-2 py-0.5"
              >
                {highlight}
              </Chip>
            ))}
          </div>
        </div>

        <p className="pt-2 border-t border-parchment-deep/70 text-sm font-semibold text-ink inline-flex items-center gap-1.5">
          <span>
            {cardLinkPrefix} {destination.name}
          </span>
          <span
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-1"
          >
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
