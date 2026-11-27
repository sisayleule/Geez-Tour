import { ExperienceCard } from '@/components/experiences';
import { Container, Section } from '@/components/layout';
import { Button, Eyebrow, type GeezNumeralValue } from '@/components/ui';
import type { Experience, HomeContent } from '@/types';

export interface ExperiencesStripProps {
  content: HomeContent['experiencesStrip'];
  experiences: readonly Experience[];
}

export function ExperiencesStrip({
  content,
  experiences,
}: ExperiencesStripProps) {
  return (
    <Section tone="parchment-deep" ariaLabelledBy="experiences-strip-heading">
      <Container>
        <div className="space-y-3 mb-10 md:mb-12">
          <Eyebrow tone="light" className="text-green">
            {content.eyebrow}
          </Eyebrow>
          <h2
            id="experiences-strip-heading"
            className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
          >
            {content.heading}
          </h2>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.slug}
              experience={experience}
              numeral={(index + 1) as GeezNumeralValue}
              headingAs="h3"
            />
          ))}
        </div>

        <div className="mt-10">
          <Button href={content.cta.href} variant="ghost" tone="light" size="lg">
            {content.cta.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
