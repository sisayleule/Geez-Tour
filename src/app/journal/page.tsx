import type { Metadata } from 'next';
import { PostCard } from '@/components/journal';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { Button } from '@/components/ui';
import { getAllPosts, journalPageContent } from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: journalPageContent.seo.title,
  },
  description: journalPageContent.seo.description,
  openGraph: {
    title: journalPageContent.seo.title,
    description: journalPageContent.seo.description,
    url: absoluteUrl('/journal'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/journal',
  },
};

export default function JournalPage() {
  const posts = getAllPosts();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: journalPageContent.breadcrumb.home, path: '/' },
    { name: journalPageContent.breadcrumb.journal, path: '/journal' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="journal-page-title"
        breadcrumb={[
          { label: journalPageContent.breadcrumb.home, href: '/' },
          { label: journalPageContent.breadcrumb.journal },
        ]}
        eyebrow={journalPageContent.eyebrow}
        heading={journalPageContent.heading}
        intro={journalPageContent.intro}
      />

      <Section tone="parchment" ariaLabelledBy="journal-list-heading">
        <Container>
          <h2 id="journal-list-heading" className="sr-only">
            {journalPageContent.eyebrow}
          </h2>

          {posts.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-base sm:text-lg text-text-body">
              {journalPageContent.emptyText}
            </p>
          )}
        </Container>
      </Section>

      <Section tone="dark" ariaLabelledBy="journal-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-5">
            <h2
              id="journal-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {journalPageContent.endCta.heading}
            </h2>
            <p className="text-base sm:text-lg text-on-dark-muted leading-relaxed">
              {journalPageContent.endCta.text}
            </p>
            <div className="pt-2">
              <Button
                href={journalPageContent.endCta.buttonHref}
                variant="primary"
                size="lg"
              >
                {journalPageContent.endCta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
