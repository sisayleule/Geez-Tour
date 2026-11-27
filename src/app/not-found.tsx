import { Container, Section } from '@/components/layout';
import { Button, Eyebrow } from '@/components/ui';
import { notFoundCopy } from '@/content/site';

export default function NotFound() {
  return (
    <Section tone="parchment" ariaLabelledBy="not-found-title">
      <Container>
        <div className="max-w-xl py-12 md:py-20 space-y-6">
          <Eyebrow tone="light">{notFoundCopy.eyebrow}</Eyebrow>
          <h1
            id="not-found-title"
            className="text-4xl sm:text-5xl font-semibold text-ink"
          >
            {notFoundCopy.headline}
          </h1>
          <p className="text-base sm:text-lg text-text-body leading-relaxed">
            {notFoundCopy.supporting}
          </p>
          <div className="pt-2">
            <Button href={notFoundCopy.ctaHref} variant="primary" size="lg">
              {notFoundCopy.ctaLabel}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
