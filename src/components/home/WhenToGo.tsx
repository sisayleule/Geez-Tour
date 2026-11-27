import { Container, Section } from '@/components/layout';
import { Button, Eyebrow } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface WhenToGoProps {
  content: HomeContent['whenToGo'];
}

export function WhenToGo({ content }: WhenToGoProps) {
  return (
    <Section tone="parchment-deep" ariaLabelledBy="when-to-go-heading">
      <Container>
        <div className="space-y-3 mb-10 md:mb-12">
          <Eyebrow tone="light" className="text-green">
            {content.eyebrow}
          </Eyebrow>
          <h2
            id="when-to-go-heading"
            className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
          >
            {content.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.seasons.map((season) => (
            <article
              key={season.label}
              className="rounded-[2px] border border-ink/15 bg-surface p-6 space-y-3"
            >
              <h3 className="font-display text-[22px] leading-[1.25] font-semibold text-ink">
                {season.label}
              </h3>
              <p className="text-sm text-text-body leading-relaxed">
                {season.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Button
            href={content.festivalLink.href}
            variant="ghost"
            tone="light"
            size="md"
          >
            {content.festivalLink.label}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
