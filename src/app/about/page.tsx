import type { Metadata } from 'next';
import { AboutTeam, ValuesGrid } from '@/components/about';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { Button } from '@/components/ui';
import { aboutPageContent, getTeam } from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: aboutPageContent.seo.title,
  },
  description: aboutPageContent.seo.description,
  openGraph: {
    title: aboutPageContent.seo.title,
    description: aboutPageContent.seo.description,
    url: absoluteUrl('/about'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  const teamMembers = getTeam();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: aboutPageContent.breadcrumb.home, path: '/' },
    { name: aboutPageContent.breadcrumb.about, path: '/about' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="about-page-title"
        breadcrumb={[
          { label: aboutPageContent.breadcrumb.home, href: '/' },
          { label: aboutPageContent.breadcrumb.about },
        ]}
        eyebrow={aboutPageContent.eyebrow}
        heading={aboutPageContent.heading}
      />

      <Section tone="parchment" ariaLabelledBy="about-story-heading">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="md:col-span-3 flex justify-start md:justify-center">
              <span
                aria-hidden="true"
                className="font-geez font-bold text-parchment-deep select-none leading-none text-[136px] sm:text-[180px] md:text-[220px]"
              >
                {aboutPageContent.watermark}
              </span>
            </div>

            <div className="md:col-span-9 max-w-[720px] space-y-6">
              <h2 id="about-story-heading" className="sr-only">
                {aboutPageContent.storyHeading}
              </h2>

              {aboutPageContent.storyParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[18px] leading-[1.75] text-text-body"
                >
                  {paragraph}
                </p>
              ))}

              <p className="rounded-[2px] border border-parchment-deep bg-surface p-6 text-base font-medium text-ink leading-relaxed">
                {aboutPageContent.founderPlaceholder}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="parchment-deep" ariaLabelledBy="about-values-heading">
        <Container>
          <div className="space-y-10">
            <h2
              id="about-values-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink"
            >
              {aboutPageContent.valuesHeading}
            </h2>

            <ValuesGrid values={aboutPageContent.values} />

            <div>
              <Button
                href={aboutPageContent.promiseLink.href}
                variant="ghost"
                tone="light"
                size="lg"
              >
                {aboutPageContent.promiseLink.label}
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <AboutTeam heading={aboutPageContent.teamHeading} members={teamMembers} />

      <Section tone="dark" ariaLabelledBy="about-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-6">
            <h2
              id="about-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {aboutPageContent.cta.heading}
            </h2>
            <div>
              <Button
                href={aboutPageContent.cta.buttonHref}
                variant="primary"
                size="lg"
              >
                {aboutPageContent.cta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
