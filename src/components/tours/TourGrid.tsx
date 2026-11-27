import { TourCard } from '@/components/tours/TourCard';
import { Button } from '@/components/ui';
import type { Tour } from '@/types';

export interface TourGridProps {
  tours: readonly Tour[];
  headingAs?: 'h2' | 'h3';
  emptyState: {
    readonly heading: string;
    readonly text: string;
    readonly clearLabel: string;
    readonly clearHref: string;
    readonly planLabel: string;
    readonly planHref: string;
  };
}

export function TourGrid({ tours, headingAs = 'h3', emptyState }: TourGridProps) {
  if (tours.length === 0) {
    return (
      <div className="bg-surface border border-parchment-deep rounded-[2px] p-8 md:p-12 max-w-2xl space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
          {emptyState.heading}
        </h2>
        <p className="text-base text-text-body leading-relaxed">
          {emptyState.text}
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-4">
          <Button href={emptyState.clearHref} variant="primary" size="md">
            {emptyState.clearLabel}
          </Button>
          <Button
            href={emptyState.planHref}
            variant="outline"
            tone="light"
            size="md"
          >
            {emptyState.planLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
      {tours.map((tour) => (
        <TourCard key={tour.slug} tour={tour} headingAs={headingAs} />
      ))}
    </div>
  );
}
