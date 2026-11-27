import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Section } from '@/components/layout';
import { TourFilters, TourGrid } from '@/components/tours';
import { Button, Eyebrow } from '@/components/ui';
import {
  TOUR_CATEGORIES,
  TOUR_DIFFICULTIES,
  TOUR_LENGTH_OPTIONS,
  filterTours,
  toursPageContent,
  type TourLengthKey,
} from '@/content';
import { absoluteUrl, defaultOgImages } from '@/lib/seo';
import type { Difficulty, TourCategory } from '@/types';

export const metadata: Metadata = {
  title: {
    absolute: toursPageContent.seo.title,
  },
  description: toursPageContent.seo.description,
  openGraph: {
    title: toursPageContent.seo.title,
    description: toursPageContent.seo.description,
    url: absoluteUrl('/tours'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/tours',
  },
};

interface ToursPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getSingleParam(
  value: string | string[] | undefined
): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
  return undefined;
}

function parseCategory(value: string | undefined): TourCategory | undefined {
  if (!value) return undefined;
  return TOUR_CATEGORIES.find((cat) => cat === value);
}

function parseDifficulty(value: string | undefined): Difficulty | undefined {
  if (!value) return undefined;
  return TOUR_DIFFICULTIES.find((diff) => diff === value);
}

function parseLength(value: string | undefined): TourLengthKey | undefined {
  if (value === 'short' || value === 'medium' || value === 'long') {
    return value;
  }
  return undefined;
}

export default async function ToursPage({ searchParams }: ToursPageProps) {
  const params = await searchParams;
  const activeCategory = parseCategory(getSingleParam(params.category));
  const activeLength = parseLength(getSingleParam(params.length));
  const activeDifficulty = parseDifficulty(getSingleParam(params.difficulty));

  const lengthRule = activeLength
    ? TOUR_LENGTH_OPTIONS.find((opt) => opt.value === activeLength)
    : undefined;

  const filteredTours = filterTours({
    category: activeCategory,
    difficulty: activeDifficulty,
    minDays: lengthRule?.minDays,
    maxDays: lengthRule?.maxDays,
  });

  const { breadcrumb, list } = toursPageContent;

  return (
    <>
      <section
        aria-labelledby="tours-page-title"
        data-surface="dark"
        className="pt-32 pb-16 md:pt-40 md:pb-20 text-parchment"
        style={{
          backgroundImage:
            'linear-gradient(135deg, var(--color-ink) 0%, var(--color-green) 100%)',
        }}
      >
        <Container>
          <div className="max-w-3xl space-y-5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-parchment/75"
            >
              <Link
                href="/"
                className="inline-flex items-center min-h-[44px] md:min-h-0 px-2 -mx-2 md:px-0 md:mx-0 hover:text-gold-light transition-colors"
              >
                {breadcrumb.home}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-parchment">
                {breadcrumb.tours}
              </span>
            </nav>

            <Eyebrow tone="dark">{list.eyebrow}</Eyebrow>
            <h1
              id="tours-page-title"
              className="font-display text-4xl sm:text-5xl md:text-[54px] font-semibold text-parchment"
            >
              {list.heading}
            </h1>
            <p className="text-base sm:text-lg text-parchment-soft max-w-2xl leading-relaxed">
              {list.intro}
            </p>
          </div>
        </Container>
      </section>

      <Section tone="parchment" ariaLabelledBy="tours-results-count">
        <Container>
          <TourFilters
            activeCategory={activeCategory}
            activeLength={activeLength}
            activeDifficulty={activeDifficulty}
          />

          <p
            id="tours-results-count"
            aria-live="polite"
            className="mt-8 mb-6 text-sm font-medium text-text-muted"
          >
            {list.formatResultCount(filteredTours.length)}
          </p>

          <TourGrid
            tours={filteredTours}
            headingAs="h2"
            emptyState={list.emptyState}
          />
        </Container>
      </Section>

      <Section tone="dark" ariaLabelledBy="tours-bottom-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-5">
            <h2
              id="tours-bottom-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {list.bottomCta.heading}
            </h2>
            <p className="text-base sm:text-lg text-on-dark-muted leading-relaxed">
              {list.bottomCta.text}
            </p>
            <div className="pt-2">
              <Button
                href={list.bottomCta.buttonHref}
                variant="primary"
                size="lg"
              >
                {list.bottomCta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
