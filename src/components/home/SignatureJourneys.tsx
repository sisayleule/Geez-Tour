import Link from 'next/link';
import { Reveal } from '@/components/home/Reveal';
import { Container, Section } from '@/components/layout';
import { Button, Eyebrow, MediaImage } from '@/components/ui';
import type { HomeContent, Tour } from '@/types';

export interface SignatureJourneysProps {
  content: HomeContent['signatureJourneys'];
  tours: readonly Tour[];
}

export function SignatureJourneys({ content, tours }: SignatureJourneysProps) {
  return (
    <Section
      tone="parchment"
      ariaLabelledBy="signature-journeys-heading"
      className="border-t border-parchment-deep"
    >
      <Container>
        <Reveal>
          <div className="space-y-3 mb-10 md:mb-12">
            <Eyebrow tone="light">{content.eyebrow}</Eyebrow>
            <h2
              id="signature-journeys-heading"
              className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
            >
              {content.heading}
            </h2>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
            {tours.map((tour) => (
              <Link
                key={tour.slug}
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
                    <h3 className="font-display text-[26px] leading-[1.18] font-semibold text-ink group-hover:text-green transition-colors">
                      {tour.title}
                    </h3>
                    <p className="text-sm text-text-body leading-relaxed">
                      {tour.tagline}
                    </p>
                  </div>

                  <p className="pt-2 border-t border-parchment-deep/70 text-sm font-semibold text-ink inline-flex items-center gap-1.5">
                    <span>
                      {content.pricePrefix} {tour.priceFrom}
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
            ))}
          </div>

          <div className="mt-10">
            <Button href={content.cta.href} variant="ghost" tone="light" size="lg">
              {content.cta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
