import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { formatPostDate, PostBody, PostCard } from '@/components/journal';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { Button, Chip, MediaImage } from '@/components/ui';
import {
  getAllPostSlugs,
  getPostBySlug,
  getReadingTimeMinutes,
  getRelatedPosts,
  journalPageContent,
} from '@/content';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  getJournalPostMetadataFields,
} from '@/lib/seo';

interface JournalPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<
  Array<{ slug: string }>
> {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: JournalPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const seo = getJournalPostMetadataFields(post);

  return {
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: seo.renderedTitle,
      description: seo.description,
      url: seo.canonicalUrl,
      type: 'article',
      publishedTime: post.publishedAt,
    },
    alternates: {
      canonical: seo.canonicalPath,
    },
  };
}

export default async function JournalPostPage({
  params,
}: JournalPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readingTime = getReadingTimeMinutes(post);
  const relatedPosts = getRelatedPosts(post.slug, 2);

  const articleJsonLd = buildArticleJsonLd(post);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: journalPageContent.breadcrumb.home, path: '/' },
    { name: journalPageContent.breadcrumb.journal, path: '/journal' },
    { name: post.title, path: `/journal/${post.slug}` },
  ]);

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="journal-post-title"
        breadcrumb={[
          { label: journalPageContent.breadcrumb.home, href: '/' },
          {
            label: journalPageContent.breadcrumb.journal,
            href: '/journal',
          },
          { label: post.title },
        ]}
        badge={
          <div>
            <Chip tone="dark">{post.category}</Chip>
          </div>
        }
        heading={post.title}
        meta={
          <p className="text-sm text-parchment/85 flex flex-wrap items-center gap-3 pt-1">
            <time dateTime={post.publishedAt}>
              {formatPostDate(post.publishedAt)}
            </time>
            <span aria-hidden="true">·</span>
            <span>
              {readingTime} {journalPageContent.readingTimeSuffix}
            </span>
          </p>
        }
      />

      <Section tone="parchment" ariaLabelledBy="article-content-heading">
        <Container>
          <h2 id="article-content-heading" className="sr-only">
            {post.title}
          </h2>
          <div className="max-w-[720px] mb-10">
            <MediaImage
              label={post.imageLabel}
              preset={post.preset}
              alt={post.title}
              priority
              sizes="(max-width: 767px) 100vw, 720px"
              className="w-full"
            />
          </div>
          <PostBody blocks={post.body} />
        </Container>
      </Section>

      <Section tone="dark" ariaLabelledBy="journal-post-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-5">
            <h2
              id="journal-post-cta-heading"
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

      {relatedPosts.length > 0 && (
        <Section tone="parchment-deep" ariaLabelledBy="keep-reading-heading">
          <Container>
            <div className="space-y-8">
              <h2
                id="keep-reading-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-ink"
              >
                {journalPageContent.keepReadingHeading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((related) => (
                  <PostCard
                    key={related.slug}
                    post={related}
                    headingAs="h3"
                  />
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
