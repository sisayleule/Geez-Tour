import Image from 'next/image';
import { Container, Section } from '@/components/layout';
import { Button, Chip, Eyebrow } from '@/components/ui';
import type { Destination, HomeContent } from '@/types';


export interface SpotlightProps {
  content: HomeContent['spotlight'];
  destination: Destination;
}

export function Spotlight({ content, destination }: SpotlightProps) {
  return (
    <Section tone="parchment" ariaLabelledBy="spotlight-heading">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="w-full rounded-sm overflow-hidden border border-ink/10">
              <Image
                src="/images/destinations/lalibela-dawn.jpg"
                alt="Bete Giyorgis rock-hewn church at dawn, Lalibela, Ethiopia"
                width={736}
                height={1217}
                sizes="(max-width: 1023px) 100vw, 560px"
                className="w-full h-auto block"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <Eyebrow tone="light">{content.eyebrow}</Eyebrow>
            <h2
              id="spotlight-heading"
              className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
            >
              {destination.name}
            </h2>
            <p className="text-base md:text-lg text-text-body leading-relaxed">
              {destination.summary}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {destination.highlights.map((highlight) => (
                <Chip key={highlight} tone="light">
                  {highlight}
                </Chip>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Button
                href={`/destinations/${destination.slug}`}
                variant="primary"
                size="lg"
              >
                {content.primaryCtaLabel}
              </Button>
              <Button
                href={content.secondaryCta.href}
                variant="ghost"
                tone="light"
                size="lg"
              >
                {content.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
