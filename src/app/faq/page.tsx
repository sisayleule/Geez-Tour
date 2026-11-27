import type { Metadata } from 'next';
import { FaqList } from '@/components/faq';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { Button } from '@/components/ui';
import { faqPageContent, getFaq } from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: faqPageContent.seo.title,
  },
  description: faqPageContent.seo.description,
  openGraph: {
    title: faqPageContent.seo.title,
    description: faqPageContent.seo.description,
    url: absoluteUrl('/faq'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/faq',
  },
};

export default function FaqPage() {
  const faqItems = getFaq();
  const faqPageJsonLd = buildFaqPageJsonLd(faqItems);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: faqPageContent.breadcrumb.home, path: '/' },
    { name: faqPageContent.breadcrumb.faq, path: '/faq' },
  ]);

  return (
    <>
      <JsonLd data={faqPageJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="faq-page-title"
        breadcrumb={[
          { label: faqPageContent.breadcrumb.home, href: '/' },
          { label: faqPageContent.breadcrumb.faq },
        ]}
        eyebrow={faqPageContent.eyebrow}
        heading={faqPageContent.heading}
        intro={faqPageContent.intro}
      />

      <Section tone="parchment" ariaLabelledBy="faq-list-heading">
        <Container>
          <h2 id="faq-list-heading" className="sr-only">
            {faqPageContent.listHeading}
          </h2>
          <FaqList items={faqItems} />
        </Container>
      </Section>

      <Section tone="dark" ariaLabelledBy="faq-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-5">
            <h2
              id="faq-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {faqPageContent.cta.heading}
            </h2>
            <p className="text-base sm:text-lg text-on-dark-muted leading-relaxed">
              {faqPageContent.cta.text}
            </p>
            <div className="pt-2">
              <Button
                href={faqPageContent.cta.buttonHref}
                variant="primary"
                size="lg"
              >
                {faqPageContent.cta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
