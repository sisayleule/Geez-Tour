import { Reveal } from '@/components/home/Reveal';
import { Container, Section } from '@/components/layout';
import { Eyebrow } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface WhyGeezTourProps {
  content: HomeContent['whyGeezTour'];
}

export function WhyGeezTour({ content }: WhyGeezTourProps) {
  return (
    <Section tone="parchment" ariaLabelledBy="why-geez-tour-heading">
      <Container>
        <Reveal>
          <div className="space-y-3 mb-12">
            <Eyebrow tone="light">{content.eyebrow}</Eyebrow>
            <h2
              id="why-geez-tour-heading"
              className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
            >
              {content.heading}
            </h2>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-8">
            {content.reasons.map((reason) => (
              <div
                key={reason.title}
                className="pt-5 border-t border-parchment-deep space-y-2.5"
              >
                <h3 className="font-display text-[22px] leading-[1.25] font-semibold text-ink">
                  {reason.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {reason.text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
