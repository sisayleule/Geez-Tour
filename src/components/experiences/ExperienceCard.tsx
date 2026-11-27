import {
  Button,
  Card,
  Chip,
  GeezNumeral,
  type GeezNumeralValue,
} from '@/components/ui';
import { experiencesPageContent } from '@/content/experiencesPage';
import type { Experience } from '@/types';

export interface ExperienceCardProps {
  experience: Experience;
  numeral: GeezNumeralValue;
  headingAs?: 'h2' | 'h3';
}

export function ExperienceCard({
  experience,
  numeral,
  headingAs: Heading = 'h2',
}: ExperienceCardProps) {
  return (
    <Card tone="light" bodyClassName="flex flex-col justify-between gap-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <GeezNumeral
            value={numeral}
            className="text-2xl font-bold text-green"
          />
          <Chip tone="light">{experience.duration}</Chip>
        </div>

        <Heading className="font-display text-[24px] leading-[1.2] font-semibold text-ink">
          {experience.title}
        </Heading>

        <p className="text-sm sm:text-base text-text-body leading-relaxed">
          {experience.description}
        </p>
      </div>

      <div className="pt-2 border-t border-parchment-deep/70">
        <Button
          href={`/plan-your-journey?experience=${experience.slug}`}
          variant="ghost"
          tone="light"
          size="md"
        >
          {experiencesPageContent.cardLinkLabel}
        </Button>
      </div>
    </Card>
  );
}
