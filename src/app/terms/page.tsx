import type { Metadata } from 'next';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { legalContent, legalPublished } from '@/content';
import {
  absoluteUrl,
  allowIndexing,
  buildBreadcrumbJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: legalContent.terms.seo.title,
  description: legalContent.terms.seo.description,
  robots: legalPublished
    ? undefined
    : {
        index: false,
        follow: allowIndexing,
      },
  openGraph: {
    title: `${legalContent.terms.seo.title} | Geez Tour`,
    description: legalContent.terms.seo.description,
    url: absoluteUrl('/terms'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: legalContent.breadcrumb.home, path: '/' },
    { name: legalContent.terms.heading, path: '/terms' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="terms-page-title"
        breadcrumb={[
          { label: legalContent.breadcrumb.home, href: '/' },
          { label: legalContent.terms.heading },
        ]}
        eyebrow={legalContent.terms.eyebrow}
        heading={legalContent.terms.heading}
      />

      <Section tone="parchment" ariaLabelledBy="terms-body-heading">
        <Container>
          <div className="max-w-[720px]">
            <h2 id="terms-body-heading" className="sr-only">
              {legalContent.terms.heading}
            </h2>
            <p className="rounded-[2px] border border-parchment-deep bg-surface p-6 text-base sm:text-lg text-ink leading-relaxed">
              {legalContent.terms.body}
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
