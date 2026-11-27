import { Container, Section } from '@/components/layout';
import { Button } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface LayoverBannerProps {
  content: HomeContent['layoverBanner'];
}

export function LayoverBanner({ content }: LayoverBannerProps) {
  return (
    <Section tone="green" ariaLabelledBy="layover-banner-heading">
      <Container>
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <h2
                id="layover-banner-heading"
                className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-parchment"
              >
                {content.heading}
              </h2>
              <p className="text-base md:text-lg text-on-dark-muted leading-relaxed">
                {content.text}
              </p>
            </div>

            <div className="shrink-0">
              <Button href={content.cta.href} variant="primary" size="lg">
                {content.cta.label}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-parchment/20">
            {content.options.map((option) => (
              <div key={option.label} className="space-y-2.5">
                <h3 className="font-display text-[24px] leading-[1.2] font-semibold text-gold-light">
                  {option.label}
                </h3>
                <p className="text-sm sm:text-base text-on-dark-muted leading-relaxed">
                  {option.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
