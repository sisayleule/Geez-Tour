import Link from 'next/link';
import { Eyebrow, MediaImage } from '@/components/ui';
import type { Tour } from '@/types';

export interface TourCardProps {
  tour: Tour;
  pricePrefix?: string;
  headingAs?: 'h2' | 'h3';
}

export function TourCard({
  tour,
  pricePrefix = 'From',
  headingAs: Heading = 'h3',
}: TourCardProps) {
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group flex flex-col rounded-[2px] border border-parchment-deep bg-surface overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-green"
    >
      <MediaImage
        label={tour.imageLabel}
        preset={tour.preset}
        alt={tour.title}
        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 380px"
        className="w-full border-0 border-b border-parchment-deep"
      />
      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <Eyebrow tone="light">
            {tour.durationDays} days · {tour.category}
          </Eyebrow>
          <Heading className="font-display text-[26px] leading-[1.18] font-semibold text-ink group-hover:text-green transition-colors">
            {tour.title}
          </Heading>
          <p className="text-sm text-text-body leading-relaxed">
            {tour.tagline}
          </p>
        </div>

        <p className="pt-2 border-t border-parchment-deep/70 text-sm font-semibold text-ink inline-flex items-center gap-1.5">
          <span>
            {pricePrefix} {tour.priceFrom}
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
