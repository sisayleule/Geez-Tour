import type { Metadata } from 'next';
import {
  destinations,
  experiences,
  faq,
  getAllDestinations,
  getAllPosts,
  getAllTours,
  homeContent,
  legalPublished,
  regions,
  siteConfig,
} from '@/content';
import type { Destination, FaqItem, JournalPost, Tour } from '@/types';

const DEFAULT_SITE_URL = 'https://geeztour.com';

function normalizeSiteUrl(rawUrl: string | undefined): string {
  const candidate = rawUrl?.trim() || DEFAULT_SITE_URL;
  return candidate.replace(/\/+$/, '') || DEFAULT_SITE_URL;
}

export const siteUrl: string = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL
);

export const allowIndexing: boolean =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

// Update this ISO date string when you change content materially.
export const CONTENT_UPDATED = '2026-11-22';

export const TITLE_SUFFIX = ' | Geez Tour';

export const defaultOgImages = [
  {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'Geez Tour — Travel in the spirit of origins.',
  },
];

export function absoluteUrl(path: string): string {
  if (!path || path === '/') {
    return `${siteUrl}/`;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteUrl}${normalized}`;
}

export function cleanValue(value: string | null | undefined): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes('[')) {
    return undefined;
  }
  return trimmed;
}

export interface ResolvedTitle {
  readonly metadataTitle: Metadata['title'];
  readonly renderedTitle: string;
}

export function resolveMetadataTitle(
  rawTitle: string | undefined,
  fallbackTitle: string,
  preferAbsolute = false
): ResolvedTitle {
  const base = rawTitle?.trim() || fallbackTitle;
  if (
    preferAbsolute ||
    base.endsWith('| Geez Tour') ||
    `${base}${TITLE_SUFFIX}`.length > 70
  ) {
    return {
      metadataTitle: { absolute: base },
      renderedTitle: base,
    };
  }

  return {
    metadataTitle: base,
    renderedTitle: `${base}${TITLE_SUFFIX}`,
  };
}

export function getTourMetadataFields(tour: Tour): {
  title: Metadata['title'];
  renderedTitle: string;
  description: string;
  canonicalPath: string;
  canonicalUrl: string;
} {
  const fallbackDesc = `${tour.tagline} A ${tour.durationDays}-day ${tour.category.toLowerCase()} journey across Ethiopia.`;
  const rawDesc = tour.seo?.description?.trim() || tour.overview?.trim() || fallbackDesc;
  const description = rawDesc.length >= 70 ? rawDesc : fallbackDesc;
  const resolved = resolveMetadataTitle(tour.seo?.title, tour.title);
  const canonicalPath = `/tours/${tour.slug}`;

  return {
    title: resolved.metadataTitle,
    renderedTitle: resolved.renderedTitle,
    description,
    canonicalPath,
    canonicalUrl: absoluteUrl(canonicalPath),
  };
}

export function getDestinationMetadataFields(destination: Destination): {
  title: Metadata['title'];
  renderedTitle: string;
  description: string;
  canonicalPath: string;
  canonicalUrl: string;
} {
  const rawSummary = destination.summary?.trim() || `${destination.name} in Ethiopia.`;
  const region = destination.regionSlug
    ? regions.find((r) => r.slug === destination.regionSlug)
    : undefined;
  const regionLabel = region ? `${region.name}, Ethiopia` : 'Ethiopia';
  const description =
    rawSummary.length >= 70
      ? rawSummary
      : `${rawSummary} Discover highlights and private journeys in ${destination.name}, ${regionLabel}.`;

  const resolved = resolveMetadataTitle(
    `${destination.name} | Ethiopia Destination`,
    destination.name
  );
  const canonicalPath = `/destinations/${destination.slug}`;

  return {
    title: resolved.metadataTitle,
    renderedTitle: resolved.renderedTitle,
    description,
    canonicalPath,
    canonicalUrl: absoluteUrl(canonicalPath),
  };
}

export function getJournalPostMetadataFields(post: JournalPost): {
  title: Metadata['title'];
  renderedTitle: string;
  description: string;
  canonicalPath: string;
  canonicalUrl: string;
} {
  const rawDesc = post.seo?.description?.trim() || post.excerpt?.trim() || post.title;
  const description =
    rawDesc.length >= 70
      ? rawDesc
      : `${rawDesc} Practical Ethiopia planning notes from Geez Tour in Addis Ababa.`;
  const resolved = resolveMetadataTitle(post.seo?.title, post.title);
  const canonicalPath = `/journal/${post.slug}`;

  return {
    title: resolved.metadataTitle,
    renderedTitle: resolved.renderedTitle,
    description,
    canonicalPath,
    canonicalUrl: absoluteUrl(canonicalPath),
  };
}

export interface BreadcrumbEntry {
  readonly name: string;
  readonly path: string;
}

export function buildBreadcrumbJsonLd(
  items: readonly BreadcrumbEntry[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildSiteGraphJsonLd(): Record<string, unknown> {
  const phone = cleanValue(siteConfig.contact.phone);
  const email = cleanValue(siteConfig.contact.email);
  const sameAs = [
    siteConfig.social.instagram,
    siteConfig.social.facebook,
    siteConfig.social.linkedin,
    siteConfig.social.youtube,
  ]
    .map((entry) => cleanValue(entry))
    .filter((entry): entry is string => Boolean(entry));

  const travelAgency: Record<string, unknown> = {
    '@type': 'TravelAgency',
    name: siteConfig.name,
    url: siteUrl,
    logo: absoluteUrl('/icon'),
    description: homeContent.seo.description,
    areaServed: 'Ethiopia',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
  };

  if (phone) {
    travelAgency.telephone = phone;
  }
  if (email) {
    travelAgency.email = email;
  }
  if (sameAs.length > 0) {
    travelAgency.sameAs = sameAs;
  }

  const webSite: Record<string, unknown> = {
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteUrl,
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [travelAgency, webSite],
  };
}

export function buildTouristTripJsonLd(tour: Tour): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    description: tour.overview,
    url: absoluteUrl(`/tours/${tour.slug}`),
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((day) => ({
        '@type': 'ListItem',
        position: day.day,
        name: day.title,
        description: day.description,
      })),
    },
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteUrl,
    },
  };
}

export function buildDestinationsItemListJsonLd(
  allDestinations: readonly Destination[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    numberOfItems: allDestinations.length,
    itemListElement: allDestinations.map((destination, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: destination.name,
      url: absoluteUrl(`/destinations/${destination.slug}`),
    })),
  };
}

export function buildTouristDestinationJsonLd(
  destination: Destination
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: destination.name,
    description: destination.summary,
    url: absoluteUrl(`/destinations/${destination.slug}`),
  };
}

export function buildFaqPageJsonLd(
  faqItems: readonly FaqItem[]
): Record<string, unknown> {
  const safeItems = faqItems.filter(
    (item) => !item.question.includes('[') && !item.answer.includes('[')
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: safeItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(post: JournalPost): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seo.description,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteUrl,
    },
    url: absoluteUrl(`/journal/${post.slug}`),
  };
}

export function buildContactPageJsonLd(options: {
  name: string;
  description: string;
}): Record<string, unknown> {
  const mainEntity: Record<string, unknown> = {
    '@type': 'TravelAgency',
    name: siteConfig.name,
    url: siteUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
  };

  const streetAddress = cleanValue(siteConfig.contact.address);
  if (streetAddress) {
    (mainEntity.address as Record<string, unknown>).streetAddress = streetAddress;
  }

  const email = cleanValue(siteConfig.contact.email);
  if (email) {
    mainEntity.email = email;
  }

  const telephone = cleanValue(siteConfig.contact.phone);
  if (telephone) {
    mainEntity.telephone = telephone;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: options.name,
    description: options.description,
    url: absoluteUrl('/contact'),
    mainEntity,
  };
}

export const STATIC_INDEXABLE_PATHS = [
  '/',
  '/tours',
  '/destinations',
  '/experiences',
  '/academic',
  '/layover',
  '/about',
  '/responsible-travel',
  '/faq',
  '/journal',
  '/contact',
  '/plan-your-journey',
] as const;

export interface SitemapItem {
  readonly url: string;
  readonly lastModified: string;
}

export function getCanonicalSitemapEntries(): SitemapItem[] {
  const staticEntries: SitemapItem[] = STATIC_INDEXABLE_PATHS.map((path) => ({
    url: absoluteUrl(path),
    lastModified: CONTENT_UPDATED,
  }));

  const legalEntries: SitemapItem[] = legalPublished
    ? [
        { url: absoluteUrl('/terms'), lastModified: CONTENT_UPDATED },
        { url: absoluteUrl('/privacy'), lastModified: CONTENT_UPDATED },
      ]
    : [];

  const tourEntries: SitemapItem[] = getAllTours().map((tour) => ({
    url: absoluteUrl(`/tours/${tour.slug}`),
    lastModified: CONTENT_UPDATED,
  }));

  const destinationEntries: SitemapItem[] = getAllDestinations().map(
    (destination) => ({
      url: absoluteUrl(`/destinations/${destination.slug}`),
      lastModified: CONTENT_UPDATED,
    })
  );

  const postEntries: SitemapItem[] = getAllPosts().map((post) => ({
    url: absoluteUrl(`/journal/${post.slug}`),
    lastModified: post.publishedAt,
  }));

  return [
    ...staticEntries,
    ...legalEntries,
    ...tourEntries,
    ...destinationEntries,
    ...postEntries,
  ];
}

export function getIndexablePathsSet(): Set<string> {
  const set = new Set<string>(STATIC_INDEXABLE_PATHS);
  if (legalPublished) {
    set.add('/terms');
    set.add('/privacy');
  }
  for (const tour of getAllTours()) {
    set.add(`/tours/${tour.slug}`);
  }
  for (const dest of destinations) {
    set.add(`/destinations/${dest.slug}`);
  }
  for (const post of getAllPosts()) {
    set.add(`/journal/${post.slug}`);
  }
  return set;
}

export function collectAllJsonLdPayloads(): Array<{
  source: string;
  data: Record<string, unknown>;
}> {
  const list: Array<{ source: string; data: Record<string, unknown> }> = [
    { source: 'site-graph', data: buildSiteGraphJsonLd() },
    {
      source: '/destinations:itemList',
      data: buildDestinationsItemListJsonLd(destinations),
    },
    { source: '/faq:faqPage', data: buildFaqPageJsonLd(faq) },
    {
      source: '/contact:contactPage',
      data: buildContactPageJsonLd({
        name: 'Speak with our team in Addis Ababa',
        description:
          'Reach the Geez Tour team in Addis Ababa by inquiry form, email, telephone, or WhatsApp. Personal replies within 24 hours.',
      }),
    },
  ];

  for (const tour of getAllTours()) {
    list.push({
      source: `/tours/${tour.slug}:touristTrip`,
      data: buildTouristTripJsonLd(tour),
    });
  }
  for (const dest of destinations) {
    list.push({
      source: `/destinations/${dest.slug}:touristDestination`,
      data: buildTouristDestinationJsonLd(dest),
    });
  }
  for (const post of getAllPosts()) {
    list.push({
      source: `/journal/${post.slug}:article`,
      data: buildArticleJsonLd(post),
    });
  }
  void experiences;
  return list;
}
