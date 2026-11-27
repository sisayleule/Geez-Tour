import type { Metadata } from 'next';
import Link from 'next/link';
import { ExperienceCard } from '@/components/experiences';
import { Container, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { Button, Eyebrow, type GeezNumeralValue } from '@/components/ui';
import { experiencesPageContent, getExperiences } from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: experiencesPageContent.seo.title,
  },
  description: experiencesPageContent.seo.description,
  openGraph: {
    title: experiencesPageContent.seo.title,
    description: experiencesPageContent.seo.description,
    url: absoluteUrl('/experiences'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/experiences',
  },
};

export default function ExperiencesPage() {
  const experiences = getExperiences();
  const { breadcrumb, bottomCta } = experiencesPageContent;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: breadcrumb.home, path: '/' },
    { name: breadcrumb.experiences, path: '/experiences' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <section
        aria-labelledby="experiences-page-title"
        data-surface="dark"
        className="pt-32 pb-16 md:pt-40 md:pb-20 text-parchment"
        style={{
          backgroundImage:
            'linear-gradient(135deg, var(--color-ink) 0%, var(--color-green) 100%)',
        }}
      >
        <Container>
          <div className="max-w-3xl space-y-5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-parchment/75"
            >
              <Link
                href="/"
                className="inline-flex items-center min-h-[44px] md:min-h-0 px-2 -mx-2 md:px-0 md:mx-0 hover:text-gold-light transition-colors"
              >
                {breadcrumb.home}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-parchment">
                {breadcrumb.experiences}
              </span>
            </nav>

            <Eyebrow tone="dark">{experiencesPageContent.eyebrow}</Eyebrow>
            <h1
              id="experiences-page-title"
              className="font-display text-4xl sm:text-5xl md:text-[54px] font-semibold text-parchment"
            >
              {experiencesPageContent.heading}
            </h1>
            <p className="text-base sm:text-lg text-parchment-soft max-w-2xl leading-relaxed">
              {experiencesPageContent.intro}
            </p>
          </div>
        </Container>
      </section>

      <Section tone="parchment" ariaLabelledBy="experiences-grid-heading">
        <Container>
          <h2 id="experiences-grid-heading" className="sr-only">
            {experiencesPageContent.eyebrow}
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
            {experiences.map((experience, index) => (
              <ExperienceCard
                key={experience.slug}
                experience={experience}
                numeral={(index + 1) as GeezNumeralValue}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="dark" ariaLabelledBy="experiences-bottom-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-5">
            <h2
              id="experiences-bottom-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {bottomCta.heading}
            </h2>
            <p className="text-base sm:text-lg text-on-dark-muted leading-relaxed">
              {bottomCta.text}
            </p>
            <div className="pt-2">
              <Button
                href={bottomCta.buttonHref}
                variant="primary"
                size="lg"
              >
                {bottomCta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
