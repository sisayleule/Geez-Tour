import { Reveal } from '@/components/home/Reveal';
import { Container, Section } from '@/components/layout';
import { Eyebrow } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface PhilosophyProps {
  content: HomeContent['philosophy'];
}

export function Philosophy({ content }: PhilosophyProps) {
  return (
    <Section tone="parchment" ariaLabelledBy="philosophy-heading">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-4 flex justify-start md:justify-center">
              <span
                aria-hidden="true"
                className="font-geez font-bold text-parchment-deep select-none leading-none text-[136px] sm:text-[180px] md:text-[220px]"
              >
                {content.watermark}
              </span>
            </div>

            <div className="md:col-span-8 space-y-5 max-w-2xl">
              <Eyebrow tone="light">{content.eyebrow}</Eyebrow>
              <h2
                id="philosophy-heading"
                className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
              >
                {content.heading}
              </h2>
              <div className="space-y-4 text-base md:text-lg text-text-body leading-relaxed">
                {content.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
