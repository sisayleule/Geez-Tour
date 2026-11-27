import type { Metadata } from 'next';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import {
  Button,
  Card,
  GeezNumeral,
  type GeezNumeralValue,
} from '@/components/ui';
import { academicPageContent } from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: academicPageContent.seo.title,
  },
  description: academicPageContent.seo.description,
  openGraph: {
    title: academicPageContent.seo.title,
    description: academicPageContent.seo.description,
    url: absoluteUrl('/academic'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/academic',
  },
};

export default function AcademicPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: academicPageContent.breadcrumb.home, path: '/' },
    { name: academicPageContent.breadcrumb.academic, path: '/academic' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="academic-page-title"
        breadcrumb={[
          { label: academicPageContent.breadcrumb.home, href: '/' },
          { label: academicPageContent.breadcrumb.academic },
        ]}
        eyebrow={academicPageContent.eyebrow}
        heading={academicPageContent.heading}
        intro={academicPageContent.intro}
      />

      {academicPageContent.founderNote.trim().length > 0 && (
        <Section
          tone="parchment"
          ariaLabelledBy="academic-founder-note-heading"
          className="border-b border-parchment-deep"
        >
          <Container>
            <div className="max-w-[720px]">
              <h2 id="academic-founder-note-heading" className="sr-only">
                Note
              </h2>
              <p className="text-base sm:text-lg text-text-body leading-relaxed">
                {academicPageContent.founderNote}
              </p>
            </div>
          </Container>
        </Section>
      )}

      <Section tone="parchment" ariaLabelledBy="academic-programmes-heading">
        <Container>
          <h2
            id="academic-programmes-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-10"
          >
            {academicPageContent.programmesHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {academicPageContent.programmes.map((programme) => (
              <Card key={programme.title} tone="light">
                <div className="space-y-3">
                  <GeezNumeral
                    value={programme.numeral}
                    className="block text-2xl font-bold text-green"
                  />
                  <h3 className="font-display text-[24px] leading-[1.2] font-semibold text-ink">
                    {programme.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-body leading-relaxed">
                    {programme.text}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section
        tone="parchment-deep"
        ariaLabelledBy="academic-provide-heading"
      >
        <Container>
          <div className="max-w-3xl space-y-8">
            <h2
              id="academic-provide-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink"
            >
              {academicPageContent.provideHeading}
            </h2>

            <ol className="space-y-4">
              {academicPageContent.provideItems.map((item, index) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 pt-4 border-t border-ink/15 first:border-t-0 first:pt-0"
                >
                  <GeezNumeral
                    value={(index + 1) as GeezNumeralValue}
                    className="text-xl font-bold text-green shrink-0"
                  />
                  <span className="text-base sm:text-lg text-ink font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="dark" ariaLabelledBy="academic-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-5">
            <h2
              id="academic-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {academicPageContent.cta.heading}
            </h2>
            <p className="text-base sm:text-lg text-on-dark-muted leading-relaxed">
              {academicPageContent.cta.text}
            </p>
            <div className="pt-2">
              <Button
                href={academicPageContent.cta.buttonHref}
                variant="primary"
                size="lg"
              >
                {academicPageContent.cta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
