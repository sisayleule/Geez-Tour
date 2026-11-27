import { Reveal } from '@/components/home/Reveal';
import { Container, Section } from '@/components/layout';
import { Button, GeezNumeral } from '@/components/ui';
import { getWhatsAppHref } from '@/lib/utils';
import type { HomeContent } from '@/types';

export interface PlanStepsAndCtaProps {
  stepsContent: HomeContent['planSteps'];
  ctaContent: HomeContent['closingCta'];
}

export function PlanStepsAndCta({
  stepsContent,
  ctaContent,
}: PlanStepsAndCtaProps) {
  const whatsappHref = getWhatsAppHref();
  const isExternalWhatsapp = whatsappHref.startsWith('http');

  return (
    <Section tone="dark" ariaLabelledBy="plan-steps-heading">
      <Container>
        <Reveal>
          <div className="pb-14 md:pb-20 border-b border-parchment/15">
            <h2
              id="plan-steps-heading"
              className="eyebrow-geez text-gold-light mb-10"
            >
              {stepsContent.heading}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {stepsContent.steps.map((step) => (
                <div key={step.numeral} className="space-y-2.5">
                  <GeezNumeral
                    value={step.numeral}
                    className="block text-[40px] font-bold text-gold-light leading-none mb-4"
                  />
                  <h3 className="font-display text-[22px] leading-[1.25] font-semibold text-parchment">
                    {step.title}
                  </h3>
                  <p className="text-sm text-on-dark-muted leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-14 md:pt-20 space-y-8">
            <h2 className="font-display text-[clamp(32px,4vw,52px)] leading-[1.12] font-semibold text-parchment max-w-[760px]">
              {ctaContent.heading}
            </h2>

            <div className="flex flex-wrap items-center gap-4">
              <Button href={ctaContent.primaryCta.href} variant="primary" size="lg">
                {ctaContent.primaryCta.label}
              </Button>
              <Button
                href={whatsappHref}
                target={isExternalWhatsapp ? '_blank' : undefined}
                rel={isExternalWhatsapp ? 'noopener noreferrer' : undefined}
                variant="outline"
                tone="dark"
                size="lg"
              >
                {ctaContent.whatsappLabel}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
