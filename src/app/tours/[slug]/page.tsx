import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Section } from '@/components/layout';
import {
  ItineraryList,
  JsonLd,
  MobileRequestBar,
  NoticeCallout,
  RequestCard,
  TourCard,
  TourFacts,
} from '@/components/tours';
import { Chip, Eyebrow, MediaImage } from '@/components/ui';
import {
  getAllTourSlugs,
  getDestinationBySlug,
  getRelatedTours,
  getTourBySlug,
  siteConfig,
  toursPageContent,
} from '@/content';
import {
  buildBreadcrumbJsonLd,
  buildTouristTripJsonLd,
  getTourMetadataFields,
} from '@/lib/seo';
import type { Destination } from '@/types';

interface TourDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<
  Array<{ slug: string }>
> {
  return getAllTourSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TourDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    return {};
  }

  const seo = getTourMetadataFields(tour);

  return {
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: seo.renderedTitle,
      description: seo.description,
      url: seo.canonicalUrl,
      type: 'website',
    },
    alternates: {
      canonical: seo.canonicalPath,
    },
  };
}

export default async function TourDetailPage({
  params,
}: TourDetailPageProps) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const destinations = tour.destinationSlugs
    .map((destSlug) => getDestinationBySlug(destSlug))
    .filter((dest): dest is Destination => Boolean(dest));

  const relatedTours = getRelatedTours(tour.slug, 3);
  const { breadcrumb, detail } = toursPageContent;

  const touristTripJsonLd = buildTouristTripJsonLd(tour);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: breadcrumb.home, path: '/' },
    { name: breadcrumb.tours, path: '/tours' },
    { name: tour.title, path: `/tours/${tour.slug}` },
  ]);

  return (
    <>
      <JsonLd data={touristTripJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <section
        aria-labelledby="tour-detail-title"
        data-surface="dark"
        className="relative overflow-hidden bg-ink text-parchment pt-32 md:pt-40"
      >
        <div
          aria-hidden="true"
          data-print-hide="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <MediaImage
            label={tour.imageLabel}
            preset={tour.preset}
            fill
            priority
            sizes="100vw"
            className="border-0 items-start justify-end pt-24 md:pt-28 pr-6"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(180deg, rgba(28, 27, 25, 0.72), rgba(28, 27, 25, 0.88))',
            }}
          />
        </div>

        <Container className="relative z-10">
          <div className="max-w-3xl space-y-4 pb-10 md:pb-14">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-parchment/80"
            >
              <Link
                href="/"
                className="inline-flex items-center min-h-[44px] md:min-h-0 px-2 -mx-2 md:px-0 md:mx-0 hover:text-gold-light transition-colors"
              >
                {breadcrumb.home}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/tours"
                className="inline-flex items-center min-h-[44px] md:min-h-0 px-2 -mx-2 md:px-0 md:mx-0 hover:text-gold-light transition-colors"
              >
                {breadcrumb.tours}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-parchment">
                {tour.title}
              </span>
            </nav>

            <h1
              id="tour-detail-title"
              className="font-display text-4xl sm:text-5xl md:text-[56px] font-semibold text-parchment"
            >
              {tour.title}
            </h1>
            <p className="text-[18px] sm:text-[20px] leading-relaxed text-parchment-soft max-w-2xl">
              {tour.tagline}
            </p>
          </div>

          <TourFacts tour={tour} />
        </Container>
      </section>

      <Section tone="parchment">
        <Container>
          <div className="flex flex-col lg:flex-row gap-14 items-start">
            <div className="flex-[2_1_520px] min-w-0 w-full space-y-12">
              <section aria-labelledby="overview-heading" className="space-y-4">
                <Eyebrow tone="light" as="span">
                  {detail.sectionHeadings.overview}
                </Eyebrow>
                <h2 id="overview-heading" className="sr-only">
                  {detail.sectionHeadings.overview}
                </h2>
                <p className="text-[19px] leading-[1.65] text-text-body">
                  {tour.overview}
                </p>
              </section>

              <section
                aria-labelledby="highlights-heading"
                className="pt-8 border-t border-parchment-deep space-y-4"
              >
                <h2
                  id="highlights-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold text-ink"
                >
                  {detail.sectionHeadings.highlights}
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {tour.highlights.map((highlight) => (
                    <Chip
                      key={highlight}
                      tone="light"
                      className="whitespace-normal shrink text-left leading-snug"
                    >
                      {highlight}
                    </Chip>
                  ))}
                </div>
              </section>

              <section
                aria-labelledby="itinerary-heading"
                className="pt-8 border-t border-parchment-deep space-y-6"
              >
                <h2
                  id="itinerary-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold text-ink"
                >
                  {detail.sectionHeadings.itinerary}
                </h2>
                <ItineraryList itinerary={tour.itinerary} />
                <NoticeCallout notice={tour.notice} />
              </section>

              <div className="pt-8 border-t border-parchment-deep grid grid-cols-1 md:grid-cols-2 gap-8">
                <section
                  aria-labelledby="included-heading"
                  className="space-y-4"
                >
                  <h2
                    id="included-heading"
                    className="font-display text-2xl font-semibold text-ink"
                  >
                    {detail.sectionHeadings.included}
                  </h2>
                  <ul className="space-y-2.5 text-sm sm:text-base text-text-body">
                    {tour.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="text-green font-semibold mt-0.5"
                        >
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-text-muted pt-1">
                    {tour.inclusionsNote}
                  </p>
                </section>

                <section
                  aria-labelledby="excluded-heading"
                  className="space-y-4"
                >
                  <h2
                    id="excluded-heading"
                    className="font-display text-2xl font-semibold text-ink"
                  >
                    {detail.sectionHeadings.notIncluded}
                  </h2>
                  <ul className="space-y-2.5 text-sm sm:text-base text-text-muted">
                    {tour.excluded.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-0.5">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section
                aria-labelledby="destinations-heading"
                className="pt-8 border-t border-parchment-deep space-y-4"
              >
                <h2
                  id="destinations-heading"
                  className="font-display text-2xl font-semibold text-ink"
                >
                  {detail.sectionHeadings.destinations}
                </h2>
                <ul className="flex flex-wrap gap-3">
                  {destinations.map((dest) => (
                    <li key={dest.slug}>
                      <Link
                        href={`/destinations/${dest.slug}`}
                        className="inline-flex items-center min-h-[44px] md:min-h-[38px] px-3.5 py-2 rounded-[2px] border border-parchment-deep bg-surface text-sm font-medium text-ink hover:border-green hover:text-green transition-colors"
                      >
                        {dest.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="flex-[1_1_320px] w-full" data-print-hide="true">
              <RequestCard tour={tour} />
            </div>
          </div>

          <footer
            data-print-contact="true"
            className="hidden print:block mt-10 pt-5 border-t border-black/25 text-xs"
          >
            <p className="font-semibold">
              {siteConfig.name} · {siteConfig.tagline}
            </p>
            <p className="mt-1">
              {siteConfig.contact.address} · {siteConfig.contact.phone} ·{' '}
              {siteConfig.contact.email}
            </p>
          </footer>
        </Container>
      </Section>

      <Section
        tone="parchment"
        ariaLabelledBy="related-tours-heading"
        data-print-hide="true"
        className="border-t border-parchment-deep"
      >
        <Container>
          <div className="space-y-8">
            <h2
              id="related-tours-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink"
            >
              {detail.sectionHeadings.related}
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
              {relatedTours.map((related) => (
                <TourCard key={related.slug} tour={related} />
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <MobileRequestBar tour={tour} />
    </>
  );
}
