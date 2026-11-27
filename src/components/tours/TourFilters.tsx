import Link from 'next/link';
import {
  TOUR_CATEGORIES,
  TOUR_DIFFICULTIES,
  TOUR_LENGTH_OPTIONS,
  toursPageContent,
  type TourLengthKey,
} from '@/content/toursPage';
import { cn } from '@/lib/utils';
import type { Difficulty, TourCategory } from '@/types';

export interface TourFiltersProps {
  activeCategory?: TourCategory;
  activeLength?: TourLengthKey;
  activeDifficulty?: Difficulty;
}

interface FilterState {
  category?: TourCategory;
  length?: TourLengthKey;
  difficulty?: Difficulty;
}

function buildToursHref({
  category,
  length,
  difficulty,
}: FilterState): string {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (length) params.set('length', length);
  if (difficulty) params.set('difficulty', difficulty);
  const query = params.toString();
  return query ? `/tours?${query}` : '/tours';
}

function filterChipClass(isActive: boolean): string {
  return cn(
    'inline-flex items-center min-h-[44px] md:min-h-[38px] px-3.5 py-2 rounded-[2px] border text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-150',
    isActive
      ? 'bg-green text-parchment border-green'
      : 'bg-surface text-ink border-parchment-deep hover:border-green hover:text-green'
  );
}

export function TourFilters({
  activeCategory,
  activeLength,
  activeDifficulty,
}: TourFiltersProps) {
  const { filterLabels, allStyleLabel, anyDifficultyLabel } =
    toursPageContent.list;

  return (
    <div className="bg-surface border border-parchment-deep rounded-[2px] p-5 sm:p-6 space-y-5">
      <div className="space-y-2.5">
        <span
          id="filter-style-label"
          className="block eyebrow-geez text-text-muted"
        >
          {filterLabels.style}
        </span>
        <div
          role="group"
          aria-label={filterLabels.style}
          aria-labelledby="filter-style-label"
          className="flex flex-wrap gap-2"
        >
          <Link
            href={buildToursHref({
              length: activeLength,
              difficulty: activeDifficulty,
            })}
            aria-current={!activeCategory ? 'true' : undefined}
            className={filterChipClass(!activeCategory)}
          >
            {allStyleLabel}
          </Link>
          {TOUR_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <Link
                key={category}
                href={buildToursHref({
                  category,
                  length: activeLength,
                  difficulty: activeDifficulty,
                })}
                aria-current={isActive ? 'true' : undefined}
                className={filterChipClass(isActive)}
              >
                {category}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-parchment-deep space-y-2.5">
        <span
          id="filter-length-label"
          className="block eyebrow-geez text-text-muted"
        >
          {filterLabels.length}
        </span>
        <div
          role="group"
          aria-label={filterLabels.length}
          aria-labelledby="filter-length-label"
          className="flex flex-wrap gap-2"
        >
          {TOUR_LENGTH_OPTIONS.map((option) => {
            const isActive = activeLength === option.value;
            return (
              <Link
                key={option.label}
                href={buildToursHref({
                  category: activeCategory,
                  length: option.value,
                  difficulty: activeDifficulty,
                })}
                aria-current={isActive ? 'true' : undefined}
                className={filterChipClass(isActive)}
              >
                {option.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-parchment-deep space-y-2.5">
        <span
          id="filter-difficulty-label"
          className="block eyebrow-geez text-text-muted"
        >
          {filterLabels.difficulty}
        </span>
        <div
          role="group"
          aria-label={filterLabels.difficulty}
          aria-labelledby="filter-difficulty-label"
          className="flex flex-wrap gap-2"
        >
          <Link
            href={buildToursHref({
              category: activeCategory,
              length: activeLength,
            })}
            aria-current={!activeDifficulty ? 'true' : undefined}
            className={filterChipClass(!activeDifficulty)}
          >
            {anyDifficultyLabel}
          </Link>
          {TOUR_DIFFICULTIES.map((difficulty) => {
            const isActive = activeDifficulty === difficulty;
            return (
              <Link
                key={difficulty}
                href={buildToursHref({
                  category: activeCategory,
                  length: activeLength,
                  difficulty,
                })}
                aria-current={isActive ? 'true' : undefined}
                className={filterChipClass(isActive)}
              >
                {difficulty}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
