import { Container, Section } from '@/components/layout';
import { Button, Eyebrow } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface AcademicBannerProps {
  content: HomeContent['academicBanner'];
}

export function AcademicBanner({ content }: AcademicBannerProps) {
  return (
    <Section tone="dark" ariaLabelledBy="academic-banner-heading">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            <h2
              id="academic-banner-heading"
              className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-parchment"
            >
              {content.heading}
            </h2>
            <p className="text-base md:text-lg text-on-dark-muted leading-relaxed">
              {content.text}
            </p>
            <div className="pt-2">
              <Button href={content.cta.href} variant="primary" size="lg">
                {content.cta.label}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {content.programmes.map((programme) => (
              <div
                key={programme.title}
                className="pt-5 border-t border-parchment/20 space-y-2"
              >
                <h3 className="font-display text-[22px] leading-[1.25] font-semibold text-parchment">
                  {programme.title}
                </h3>
                <p className="text-sm text-on-dark-muted leading-relaxed">
                  {programme.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
