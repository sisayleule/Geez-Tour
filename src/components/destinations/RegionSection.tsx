import { DestinationCard } from '@/components/destinations/DestinationCard';
import { Container, Section, type SectionTone } from '@/components/layout';
import { GeezNumeral, type GeezNumeralValue } from '@/components/ui';
import type { Destination } from '@/types';

export interface RegionSectionProps {
  id: string;
  numeral?: GeezNumeralValue;
  title: string;
  subtitle: string;
  destinations: readonly Destination[];
  tone?: Extract<SectionTone, 'parchment' | 'parchment-deep'>;
}

export function RegionSection({
  id,
  numeral,
  title,
  subtitle,
  destinations,
  tone = 'parchment',
}: RegionSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      tone={tone}
      ariaLabelledBy={headingId}
    >
      <Container>
        <div className="space-y-3 mb-10">
          {numeral && (
            <GeezNumeral
              value={numeral}
              className="block text-2xl font-bold text-green"
            />
          )}
          <h2
            id={headingId}
            className="font-display text-[32px] leading-[1.15] font-semibold text-ink"
          >
            {title}
          </h2>
          <p className="text-base text-text-muted max-w-2xl">{subtitle}</p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
