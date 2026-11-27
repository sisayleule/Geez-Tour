import type { Metadata } from 'next';
import { DestinationCard, DestinationHero } from '@/components/destinations';
import { Container, Section } from '@/components/layout';
import { JsonLd, TourCard } from '@/components/tours';
import { Button, GeezNumeral, type GeezNumeralValue } from '@/components/ui';
import {
  destinationsPageContent,
  getAllDestinations,
  getDestinationBySlug,
  getDestinationsByRegion,
  getRegions,
  getToursByDestination,
} from '@/content';
import {
  buildBreadcrumbJsonLd,
  buildTouristDestinationJsonLd,
  getDestinationMetadataFields,
} from '@/lib/seo';
import { notFound } from 'next/navigation';

interface DestinationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<
  Array<{ slug: string }>
> {
  return getAllDestinations().map((destination) => ({
    slug: destination.slug,
  }));
}

export async function generateMetadata({
  params,
}: DestinationDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return {};
  }

  const seo = getDestinationMetadataFields(destination);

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

export default async function DestinationDetailPage({
  params,
}: DestinationDetailPageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const regions = getRegions();
  const region = destination.regionSlug
    ? regions.find((r) => r.slug === destination.regionSlug)
    : undefined;

  const tours = getToursByDestination(destination.slug);
  const otherRegionDestinations = region
    ? getDestinationsByRegion(region.slug).filter(
        (item) => item.slug !== destination.slug
      )
    : [];

  const { breadcrumb, detail } = destinationsPageContent;

  const touristDestinationJsonLd = buildTouristDestinationJsonLd(destination);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: breadcrumb.home, path: '/' },
    { name: breadcrumb.destinations, path: '/destinations' },
    { name: destination.name, path: `/destinations/${destination.slug}` },
  ]);

  return (
    <>
      <JsonLd data={touristDestinationJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <DestinationHero destination={destination} regionName={region?.name} />

      <Section tone="parchment" ariaLabelledBy="about-destination-heading">
        <Container>
          <div className="max-w-3xl space-y-10">
            <div className="space-y-4">
              <h2
                id="about-destination-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-ink"
              >
                {detail.aboutHeading}
              </h2>
              <p className="text-[19px] leading-[1.65] text-text-body">
                {destination.summary}
              </p>
            </div>

            <div className="pt-8 border-t border-parchment-deep space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                {detail.highlightsHeading}
              </h2>
              <ol className="space-y-4">
                {destination.highlights.map((highlight, index) => (
                  <li
                    key={highlight}
                    className="flex items-baseline gap-4 border-t border-parchment-deep/70 pt-4 first:border-t-0 first:pt-0"
                  >
                    <GeezNumeral
                      value={(index + 1) as GeezNumeralValue}
                      className="text-xl font-bold text-green shrink-0"
                    />
                    <span className="text-base sm:text-lg text-ink font-medium">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section
        tone="parchment"
        ariaLabelledBy="destination-journeys-heading"
        className="border-t border-parchment-deep"
      >
        <Container>
          <div className="space-y-8">
            <h2
              id="destination-journeys-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink"
            >
              {detail.journeysHeadingPrefix} {destination.name}
            </h2>

            {tours.length > 0 ? (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
                {tours.map((tour) => (
                  <TourCard key={tour.slug} tour={tour} />
                ))}
              </div>
            ) : (
              <p className="text-base sm:text-lg text-text-body max-w-2xl leading-relaxed">
                {detail.noJourneyText(destination.name)}
              </p>
            )}
          </div>
        </Container>
      </Section>

      {region && otherRegionDestinations.length > 0 && (
        <Section
          tone="parchment"
          ariaLabelledBy="more-in-region-heading"
          className="border-t border-parchment-deep"
        >
          <Container>
            <div className="space-y-8">
              <h2
                id="more-in-region-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-ink"
              >
                {detail.moreInPrefix} {region.name}
              </h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
                {otherRegionDestinations.map((other) => (
                  <DestinationCard key={other.slug} destination={other} />
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      <Section tone="dark" ariaLabelledBy="plan-destination-heading">
        <Container>
          <div className="max-w-2xl space-y-5">
            <h2
              id="plan-destination-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {detail.planHeading}
            </h2>
            <p className="text-base sm:text-lg text-on-dark-muted leading-relaxed">
              {detail.requestText(destination.name)}
            </p>
            <div className="pt-2">
              <Button
                href={`/plan-your-journey?destination=${destination.slug}`}
                variant="primary"
                size="lg"
              >
                {detail.requestButtonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
