import { toursPageContent } from '@/content/toursPage';
import type { ItineraryDay } from '@/types';

export interface ItineraryListProps {
  itinerary: readonly ItineraryDay[];
}

export function ItineraryList({ itinerary }: ItineraryListProps) {
  const { dayLabel } = toursPageContent.detail;

  return (
    <ol className="border-b border-parchment-deep">
      {itinerary.map((item) => (
        <li
          key={item.day}
          data-itinerary-row="true"
          className="border-t border-parchment-deep py-5 md:py-6 flex flex-col md:flex-row md:gap-8 gap-2"
        >
          <div className="md:w-64 md:shrink-0">
            <span className="block text-xs uppercase tracking-[0.16em] font-semibold text-green">
              {dayLabel} {item.day}
            </span>
            <h3 className="font-display text-xl font-semibold text-ink mt-1">
              {item.title}
            </h3>
          </div>
          <p className="flex-1 text-base text-text-body leading-relaxed">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
