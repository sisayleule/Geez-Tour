import type { Metadata } from 'next';
import Link from 'next/link';
import { RegionSection } from '@/components/destinations';
import { Container, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { Button, Eyebrow, type GeezNumeralValue } from '@/components/ui';
import {
  destinationsPageContent,
  getAllDestinations,
  getDestinationsByRegion,
  getRegions,
} from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildDestinationsItemListJsonLd,
  defaultOgImages,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: destinationsPageContent.seo.title,
  },
  description: destinationsPageContent.seo.description,
  openGraph: {
    title: destinationsPageContent.seo.title,
    description: destinationsPageContent.seo.description,
    url: absoluteUrl('/destinations'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/destinations',
  },
};

export default function DestinationsPage() {
  const regions = getRegions();
  const allDestinations = getAllDestinations();
  const nearAddisDestinations = allDestinations.filter(
    (destination) => destination.regionSlug === null
  );
  const { breadcrumb, list } = destinationsPageContent;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: breadcrumb.home, path: '/' },
    { name: breadcrumb.destinations, path: '/destinations' },
  ]);

  const itemListJsonLd = buildDestinationsItemListJsonLd(allDestinations);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={itemListJsonLd} />

      <section
        aria-labelledby="destinations-page-title"
        data-surface="dark"
        className="pt-32 pb-16 md:pt-40 md:pb-20 text-parchment"
        style={{
          backgroundImage:
            'linear-gradient(135deg, var(--color-ink) 0%, var(--color-green) 100%)',
        }}
      >
        <Container>
          <div className="max-w-3xl space-y-5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-medium text-parchment/75"
            >
              <Link
                href="/"
                className="inline-flex items-center min-h-[44px] md:min-h-0 px-2 -mx-2 md:px-0 md:mx-0 hover:text-gold-light transition-colors"
              >
                {breadcrumb.home}
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-parchment">
                {breadcrumb.destinations}
              </span>
            </nav>

            <Eyebrow tone="dark">{list.eyebrow}</Eyebrow>
            <h1
              id="destinations-page-title"
              className="font-display text-4xl sm:text-5xl md:text-[54px] font-semibold text-parchment"
            >
              {list.heading}
            </h1>
            <p className="text-base sm:text-lg text-parchment-soft max-w-2xl leading-relaxed">
              {list.intro}
            </p>
          </div>
        </Container>
      </section>

      <nav
        aria-label={list.jumpNavAria}
        className="bg-parchment border-b border-parchment-deep py-4"
      >
        <Container>
          <ul className="flex flex-wrap items-center gap-2.5">
            {regions.map((region) => (
              <li key={region.slug}>
                <a
                  href={`#${region.slug}`}
                  className="inline-flex items-center min-h-[44px] md:min-h-[36px] px-3 py-1.5 rounded-[2px] border border-parchment-deep bg-surface text-xs sm:text-sm font-medium text-ink hover:border-green hover:text-green transition-colors whitespace-nowrap"
                >
                  {region.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`#${list.nearAddisSlug}`}
                className="inline-flex items-center min-h-[44px] md:min-h-[36px] px-3 py-1.5 rounded-[2px] border border-parchment-deep bg-surface text-xs sm:text-sm font-medium text-ink hover:border-green hover:text-green transition-colors whitespace-nowrap"
              >
                {list.extraGroupHeading}
              </a>
            </li>
          </ul>
        </Container>
      </nav>

      {regions.map((region, index) => (
        <RegionSection
          key={region.slug}
          id={region.slug}
          numeral={region.numeral as GeezNumeralValue}
          title={region.name}
          subtitle={region.places}
          destinations={getDestinationsByRegion(region.slug)}
          tone={index % 2 === 0 ? 'parchment' : 'parchment-deep'}
        />
      ))}

      {nearAddisDestinations.length > 0 && (
        <RegionSection
          id={list.nearAddisSlug}
          title={list.extraGroupHeading}
          subtitle={list.extraGroupIntro}
          destinations={nearAddisDestinations}
          tone="parchment"
        />
      )}

      <Section tone="dark" ariaLabelledBy="destinations-bottom-cta-heading">
        <Container>
          <div className="max-w-2xl space-y-5">
            <h2
              id="destinations-bottom-cta-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-parchment"
            >
              {list.bottomCta.heading}
            </h2>
            <p className="text-base sm:text-lg text-on-dark-muted leading-relaxed">
              {list.bottomCta.text}
            </p>
            <div className="pt-2">
              <Button
                href={list.bottomCta.buttonHref}
                variant="primary"
                size="lg"
              >
                {list.bottomCta.buttonLabel}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
