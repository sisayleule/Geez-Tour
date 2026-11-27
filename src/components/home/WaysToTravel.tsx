import Link from 'next/link';
import { Reveal } from '@/components/home/Reveal';
import { Container, Section } from '@/components/layout';
import { Chip, Eyebrow } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface WaysToTravelProps {
  content: HomeContent['waysToTravel'];
}

export function WaysToTravel({ content }: WaysToTravelProps) {
  return (
    <Section
      tone="parchment"
      ariaLabelledBy="ways-to-travel-heading"
      className="border-t border-parchment-deep"
    >
      <Container>
        <Reveal>
          <div className="space-y-6">
            <div className="space-y-3">
              <Eyebrow tone="light">{content.eyebrow}</Eyebrow>
              <h2
                id="ways-to-travel-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-ink"
              >
                {content.heading}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {content.chips.map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  className="inline-flex rounded-[2px] group"
                >
                  <Chip
                    tone="light"
                    className="min-h-[44px] md:min-h-[38px] px-4 py-2 text-sm group-hover:border-green group-hover:text-green transition-colors"
                  >
                    {chip.label}
                  </Chip>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
