'use client';

import { useEffect } from 'react';
import { Container, Section } from '@/components/layout';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';

export interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section tone="parchment" ariaLabelledBy="error-page-title">
      <Container>
        <div className="max-w-xl py-12 md:py-20 space-y-6">
          <Eyebrow tone="light">Unexpected interruption</Eyebrow>
          <h1
            id="error-page-title"
            className="text-4xl sm:text-5xl font-semibold text-ink"
          >
            Something went wrong on our side.
          </h1>
          <p className="text-base sm:text-lg text-text-body leading-relaxed">
            Please try again, or return to the home page to continue planning
            your journey.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Button onClick={() => reset()} variant="primary" size="lg">
              Try again
            </Button>
            <Button href="/" variant="outline" tone="light" size="lg">
              Back to Home
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
