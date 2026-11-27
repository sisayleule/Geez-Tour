import type { Metadata } from 'next';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { Button, GeezNumeral } from '@/components/ui';
import { responsibleTravelContent } from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: responsibleTravelContent.seo.title,
  },
  description: responsibleTravelContent.seo.description,
  openGraph: {
    title: responsibleTravelContent.seo.title,
    description: responsibleTravelContent.seo.description,
    url: absoluteUrl('/responsible-travel'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/responsible-travel',
  },
};

export default function ResponsibleTravelPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: responsibleTravelContent.breadcrumb.home, path: '/' },
    {
      name: responsibleTravelContent.breadcrumb.responsibleTravel,
      path: '/responsible-travel',
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="responsible-page-title"
        breadcrumb={[
          { label: responsibleTravelContent.breadcrumb.home, href: '/' },
          { label: responsibleTravelContent.breadcrumb.responsibleTravel },
        ]}
        eyebrow={responsibleTravelContent.eyebrow}
        heading={responsibleTravelContent.heading}
        intro={responsibleTravelContent.intro}
      />

      <Section tone="parchment" ariaLabelledBy="responsible-promises-heading">
        <Container>
          <div className="max-w-4xl">
            <h2 id="responsible-promises-heading" className="sr-only">
              {responsibleTravelContent.promisesHeading}
            </h2>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
              {responsibleTravelContent.promises.map((item) => (
                <li
                  key={item.numeral}
                  className="pt-6 border-t border-parchment-deep flex items-baseline gap-5"
                >
                  <GeezNumeral
                    value={item.numeral}
                    className="text-3xl font-bold text-green shrink-0"
                  />
                  <p className="text-lg sm:text-xl text-ink leading-relaxed font-medium">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="dark" ariaLabelledBy="responsible-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-6">
            <h2
              id="responsible-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {responsibleTravelContent.cta.heading}
            </h2>
            <div>
              <Button
                href={responsibleTravelContent.cta.buttonHref}
                variant="primary"
                size="lg"
              >
                {responsibleTravelContent.cta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
