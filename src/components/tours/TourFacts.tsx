import { toursPageContent } from '@/content/toursPage';
import type { Tour } from '@/types';

export interface TourFactsProps {
  tour: Tour;
}

export function TourFacts({ tour }: TourFactsProps) {
  const { factLabels, priceUnit } = toursPageContent.detail;

  const facts = [
    { label: factLabels.duration, value: `${tour.durationDays} days` },
    { label: factLabels.style, value: `${tour.format} · ${tour.category}` },
    { label: factLabels.difficulty, value: tour.difficulty },
    { label: factLabels.bestSeason, value: tour.bestSeason },
    { label: factLabels.from, value: `${tour.priceFrom} ${priceUnit}` },
  ] as const;

  return (
    <dl className="py-5 border-t border-parchment/20 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
      {facts.map((fact) => (
        <div key={fact.label} className="space-y-1">
          <dt className="eyebrow-geez text-gold-light">{fact.label}</dt>
          <dd className="text-[15px] text-parchment font-medium leading-snug">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
