import Link from 'next/link';
import { Container } from '@/components/layout';
import { Eyebrow, MediaImage } from '@/components/ui';
import { destinationsPageContent } from '@/content/destinationsPage';
import type { Destination } from '@/types';

export interface DestinationHeroProps {
  destination: Destination;
  regionName?: string;
}

export function DestinationHero({
  destination,
  regionName,
}: DestinationHeroProps) {
  const { breadcrumb } = destinationsPageContent;

  return (
    <section
      aria-labelledby="destination-detail-title"
      data-surface="dark"
      className="relative overflow-hidden bg-ink text-parchment pt-32 pb-16 md:pt-40 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <MediaImage
          label={destination.imageLabel}
          preset={destination.preset}
          fill
          priority
          sizes="100vw"
          className="border-0 items-start justify-end pt-24 md:pt-28 pr-6"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(28, 27, 25, 0.72), rgba(28, 27, 25, 0.88))',
          }}
        />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-parchment/80"
          >
            <Link
              href="/"
              className="inline-flex items-center min-h-[44px] md:min-h-0 px-2 -mx-2 md:px-0 md:mx-0 hover:text-gold-light transition-colors"
            >
              {breadcrumb.home}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/destinations"
              className="inline-flex items-center min-h-[44px] md:min-h-0 px-2 -mx-2 md:px-0 md:mx-0 hover:text-gold-light transition-colors"
            >
              {breadcrumb.destinations}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-parchment">
              {destination.name}
            </span>
          </nav>

          {regionName && <Eyebrow tone="dark">{regionName}</Eyebrow>}

          <h1
            id="destination-detail-title"
            className="font-display text-4xl sm:text-5xl md:text-[56px] font-semibold text-parchment"
          >
            {destination.name}
          </h1>
        </div>
      </Container>
    </section>
  );
}
