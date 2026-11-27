import type { Metadata } from 'next';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd, NoticeCallout } from '@/components/tours';
import { Button, Card, Eyebrow } from '@/components/ui';
import { layoverPageContent } from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: layoverPageContent.seo.title,
  },
  description: layoverPageContent.seo.description,
  openGraph: {
    title: layoverPageContent.seo.title,
    description: layoverPageContent.seo.description,
    url: absoluteUrl('/layover'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/layover',
  },
};

export default function LayoverPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: layoverPageContent.breadcrumb.home, path: '/' },
    { name: layoverPageContent.breadcrumb.layover, path: '/layover' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="layover-page-title"
        breadcrumb={[
          { label: layoverPageContent.breadcrumb.home, href: '/' },
          { label: layoverPageContent.breadcrumb.layover },
        ]}
        eyebrow={layoverPageContent.eyebrow}
        heading={layoverPageContent.heading}
        intro={layoverPageContent.intro}
      />

      <Section tone="parchment" ariaLabelledBy="layover-plans-heading">
        <Container>
          <div className="space-y-10">
            <h2 id="layover-plans-heading" className="sr-only">
              {layoverPageContent.plansHeading}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {layoverPageContent.plans.map((plan) => (
                <Card key={plan.label} tone="light">
                  <div className="space-y-3">
                    <Eyebrow tone="light">{plan.label}</Eyebrow>
                    <p className="text-base text-text-body leading-relaxed">
                      {plan.text}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="max-w-3xl">
              <NoticeCallout
                notice={{
                  title: layoverPageContent.tipTitle,
                  text: layoverPageContent.tipText,
                }}
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dark" ariaLabelledBy="layover-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-6">
            <h2
              id="layover-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {layoverPageContent.cta.heading}
            </h2>
            <div>
              <Button
                href={layoverPageContent.cta.buttonHref}
                variant="primary"
                size="lg"
              >
                {layoverPageContent.cta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
