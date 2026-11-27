import { Container, Section } from '@/components/layout';
import { Eyebrow, GeezNumeral } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface ResponsibleTravelProps {
  content: HomeContent['responsibleTravel'];
}

export function ResponsibleTravel({ content }: ResponsibleTravelProps) {
  return (
    <Section tone="parchment-deep" ariaLabelledBy="responsible-travel-heading">
      <Container>
        <div className="space-y-3 mb-10 md:mb-12">
          <Eyebrow tone="light" className="text-green">
            {content.eyebrow}
          </Eyebrow>
          <h2
            id="responsible-travel-heading"
            className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
          >
            {content.heading}
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {content.items.map((item) => (
            <li
              key={item.numeral}
              className="pt-5 border-t border-ink/15 flex items-baseline gap-4"
            >
              <GeezNumeral
                value={item.numeral}
                className="text-2xl font-bold text-green shrink-0"
              />
              <p className="text-base sm:text-lg text-ink leading-relaxed">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
