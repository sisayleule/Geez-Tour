import Link from 'next/link';
import { Reveal } from '@/components/home/Reveal';
import { Container, Section } from '@/components/layout';
import {
  Eyebrow,
  GeezNumeral,
  type GeezNumeralValue,
} from '@/components/ui';
import type { HomeContent, Region } from '@/types';

export interface RegionsProps {
  content: HomeContent['destinationsSection'];
  regions: readonly Region[];
}

export function Regions({ content, regions }: RegionsProps) {
  return (
    <Section tone="green" ariaLabelledBy="regions-heading">
      <Container>
        <Reveal>
          <div className="space-y-3 mb-12">
            <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            <h2
              id="regions-heading"
              className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-parchment"
            >
              {content.heading}
            </h2>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-8 gap-y-10">
            {regions.map((region) => (
              <Link
                key={region.slug}
                href={`${content.href}#${region.slug}`}
                className="group block pt-5 border-t border-parchment/25 hover:border-gold-light transition-colors space-y-2.5"
              >
                <GeezNumeral
                  value={region.numeral as GeezNumeralValue}
                  className="block text-2xl font-bold text-gold-light"
                />
                <h3 className="font-display text-[24px] leading-[1.2] font-semibold text-parchment group-hover:text-gold-light transition-colors">
                  {region.name}
                </h3>
                <p className="text-sm text-on-dark-muted">{region.places}</p>
              </Link>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
