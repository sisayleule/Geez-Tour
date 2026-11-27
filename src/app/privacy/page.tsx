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
  title: legalContent.privacy.seo.title,
  description: legalContent.privacy.seo.description,
  robots: legalPublished
    ? undefined
    : {
        index: false,
        follow: allowIndexing,
      },
  openGraph: {
    title: `${legalContent.privacy.seo.title} | Geez Tour`,
    description: legalContent.privacy.seo.description,
    url: absoluteUrl('/privacy'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: legalContent.breadcrumb.home, path: '/' },
    { name: legalContent.privacy.heading, path: '/privacy' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="privacy-page-title"
        breadcrumb={[
          { label: legalContent.breadcrumb.home, href: '/' },
          { label: legalContent.privacy.heading },
        ]}
        eyebrow={legalContent.privacy.eyebrow}
        heading={legalContent.privacy.heading}
      />

      <Section tone="parchment" ariaLabelledBy="privacy-body-heading">
        <Container>
          <div className="max-w-[720px]">
            <h2 id="privacy-body-heading" className="sr-only">
              {legalContent.privacy.heading}
            </h2>
            <p className="rounded-[2px] border border-parchment-deep bg-surface p-6 text-base sm:text-lg text-ink leading-relaxed">
              {legalContent.privacy.body}
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
