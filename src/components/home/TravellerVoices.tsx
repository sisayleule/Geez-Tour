import { ArrowUpRight } from 'lucide-react';
import { Container, Section } from '@/components/layout';
import { Eyebrow } from '@/components/ui';
import type { HomeContent, Review } from '@/types';

export interface TravellerVoicesProps {
  content: HomeContent['travellerVoices'];
  reviews: readonly Review[];
}

export function TravellerVoices({ content, reviews }: TravellerVoicesProps) {
  if (reviews.length === 0) {
    return null;
  }

  return (
    <Section tone="parchment" ariaLabelledBy="traveller-voices-heading">
      <Container>
        <div className="space-y-3 mb-10 md:mb-12">
          <Eyebrow tone="light">{content.eyebrow}</Eyebrow>
          <h2
            id="traveller-voices-heading"
            className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
          >
            {content.heading}
          </h2>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {reviews.map((review) => (
            <article
              key={`${review.firstName}-${review.tripSlug}-${review.monthYear}`}
              className="rounded-[2px] border border-parchment-deep bg-surface p-6 md:p-7 flex flex-col justify-between gap-6"
            >
              <blockquote className="font-display italic text-lg sm:text-xl leading-relaxed text-ink">
                “{review.quote}”
              </blockquote>

              <div className="pt-4 border-t border-parchment-deep/70 flex flex-wrap items-center justify-between gap-3 text-sm">
                <p className="text-text-muted">
                  <span className="font-semibold text-ink">
                    {review.firstName}
                  </span>
                  {' · '}
                  {review.country}
                  {' · '}
                  {review.tripSlug}
                  {' · '}
                  {review.monthYear}
                </p>

                <a
                  href={review.sourceUrl}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-green hover:underline"
                >
                  <span>{content.sourceLinkLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
