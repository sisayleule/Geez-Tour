import {
  aboutPageContent,
  academicPageContent,
  contactPageContent,
  destinationsPageContent,
  experiencesPageContent,
  faqPageContent,
  getAllDestinations,
  getAllPosts,
  getAllTours,
  homeContent,
  journalPageContent,
  layoverPageContent,
  legalContent,
  legalPublished,
  planPageContent,
  responsibleTravelContent,
  toursPageContent,
} from '../src/content';
import {
  buildBreadcrumbJsonLd,
  collectAllJsonLdPayloads,
  getCanonicalSitemapEntries,
  getDestinationMetadataFields,
  getIndexablePathsSet,
  getJournalPostMetadataFields,
  getTourMetadataFields,
  siteUrl,
} from '../src/lib/seo';

interface RouteSeoRecord {
  readonly path: string;
  readonly renderedTitle: string;
  readonly description: string;
}

const errors: string[] = [];
const warnings: string[] = [];

function assert(condition: boolean, message: string): void {
  if (!condition) {
    errors.push(message);
  }
}

const DISALLOWED_SCHEMA_KEYS = new Set([
  'price',
  'priceRange',
  'offers',
  'aggregateRating',
  'review',
  'award',
  'awards',
  'potentialAction',
]);

const URL_SCHEMA_KEYS = new Set(['url', 'item', 'logo']);

function inspectJsonLdValue(
  value: unknown,
  path: string,
  source: string
): void {
  if (typeof value === 'string') {
    assert(
      !value.includes('[') && !value.includes(']'),
      `${source} -> ${path} contains bracketed placeholder: "${value}"`
    );
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      inspectJsonLdValue(item, `${path}[${index}]`, source);
    });
    return;
  }

  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      assert(
        !DISALLOWED_SCHEMA_KEYS.has(key),
        `${source} -> ${path}.${key} uses disallowed schema property "${key}"`
      );
      if (URL_SCHEMA_KEYS.has(key) && typeof child === 'string') {
        assert(
          child.startsWith('https://') || child.startsWith('http://'),
          `${source} -> ${path}.${key} must be an absolute URL, got "${child}"`
        );
      }
      inspectJsonLdValue(child, `${path}.${key}`, source);
    }
  }
}

// 1. Collect all indexable routes and their resolved title & description
const routeRecords: RouteSeoRecord[] = [
  {
    path: '/',
    renderedTitle: homeContent.seo.title,
    description: homeContent.seo.description,
  },
  {
    path: '/tours',
    renderedTitle: toursPageContent.seo.title,
    description: toursPageContent.seo.description,
  },
  {
    path: '/destinations',
    renderedTitle: destinationsPageContent.seo.title,
    description: destinationsPageContent.seo.description,
  },
  {
    path: '/experiences',
    renderedTitle: experiencesPageContent.seo.title,
    description: experiencesPageContent.seo.description,
  },
  {
    path: '/academic',
    renderedTitle: academicPageContent.seo.title,
    description: academicPageContent.seo.description,
  },
  {
    path: '/layover',
    renderedTitle: layoverPageContent.seo.title,
    description: layoverPageContent.seo.description,
  },
  {
    path: '/about',
    renderedTitle: aboutPageContent.seo.title,
    description: aboutPageContent.seo.description,
  },
  {
    path: '/responsible-travel',
    renderedTitle: responsibleTravelContent.seo.title,
    description: responsibleTravelContent.seo.description,
  },
  {
    path: '/faq',
    renderedTitle: faqPageContent.seo.title,
    description: faqPageContent.seo.description,
  },
  {
    path: '/journal',
    renderedTitle: journalPageContent.seo.title,
    description: journalPageContent.seo.description,
  },
  {
    path: '/contact',
    renderedTitle: contactPageContent.seo.title,
    description: contactPageContent.seo.description,
  },
  {
    path: '/plan-your-journey',
    renderedTitle: planPageContent.seo.title,
    description: planPageContent.seo.description,
  },
];

if (legalPublished) {
  routeRecords.push(
    {
      path: '/terms',
      renderedTitle: `${legalContent.terms.seo.title} | Geez Tour`,
      description: legalContent.terms.seo.description,
    },
    {
      path: '/privacy',
      renderedTitle: `${legalContent.privacy.seo.title} | Geez Tour`,
      description: legalContent.privacy.seo.description,
    }
  );
}

for (const tour of getAllTours()) {
  const meta = getTourMetadataFields(tour);
  routeRecords.push({
    path: meta.canonicalPath,
    renderedTitle: meta.renderedTitle,
    description: meta.description,
  });
}

for (const destination of getAllDestinations()) {
  const meta = getDestinationMetadataFields(destination);
  routeRecords.push({
    path: meta.canonicalPath,
    renderedTitle: meta.renderedTitle,
    description: meta.description,
  });
}

for (const post of getAllPosts()) {
  const meta = getJournalPostMetadataFields(post);
  routeRecords.push({
    path: meta.canonicalPath,
    renderedTitle: meta.renderedTitle,
    description: meta.description,
  });
}

// 2. Check lengths, placeholders, and uniqueness across all indexable routes
const seenTitles = new Map<string, string>();
const seenDescriptions = new Map<string, string>();

for (const record of routeRecords) {
  const titleLen = record.renderedTitle.length;
  const descLen = record.description.length;

  assert(titleLen > 0, `${record.path}: empty SEO title`);
  assert(
    titleLen <= 70,
    `${record.path}: title exceeds 70 chars (${titleLen}): "${record.renderedTitle}"`
  );
  if (titleLen > 60) {
    warnings.push(
      `${record.path}: title is ${titleLen} chars (> 60 recommended): "${record.renderedTitle}"`
    );
  }
  assert(
    !record.renderedTitle.includes('[') && !record.renderedTitle.includes(']'),
    `${record.path}: SEO title contains bracketed placeholder`
  );

  assert(
    descLen >= 70 && descLen <= 165,
    `${record.path}: meta description length must be 70–165 chars, got ${descLen}: "${record.description}"`
  );
  assert(
    !record.description.includes('[') && !record.description.includes(']'),
    `${record.path}: meta description contains bracketed placeholder`
  );

  const prevTitleOwner = seenTitles.get(record.renderedTitle);
  assert(
    !prevTitleOwner,
    `Duplicate SEO title shared by ${prevTitleOwner} and ${record.path}: "${record.renderedTitle}"`
  );
  seenTitles.set(record.renderedTitle, record.path);

  const prevDescOwner = seenDescriptions.get(record.description);
  assert(
    !prevDescOwner,
    `Duplicate meta description shared by ${prevDescOwner} and ${record.path}: "${record.description}"`
  );
  seenDescriptions.set(record.description, record.path);
}

// 3. Validate canonical sitemap entries match the indexable route set 1-to-1
const sitemapEntries = getCanonicalSitemapEntries();
const indexablePaths = getIndexablePathsSet();
const sitemapPaths = new Set<string>();

for (const entry of sitemapEntries) {
  assert(
    entry.url.startsWith(siteUrl),
    `Sitemap entry "${entry.url}" does not start with siteUrl "${siteUrl}"`
  );
  assert(
    !entry.url.includes('?'),
    `Sitemap entry must not include query string: "${entry.url}"`
  );
  assert(
    !Number.isNaN(Date.parse(entry.lastModified)),
    `Sitemap entry "${entry.url}" has invalid ISO lastModified: "${entry.lastModified}"`
  );

  const pathname = new URL(entry.url).pathname;
  assert(
    pathname !== '/styleguide',
    'Sitemap must never include /styleguide'
  );
  assert(
    !pathname.startsWith('/api'),
    `Sitemap must never include API routes: "${pathname}"`
  );
  if (!legalPublished) {
    assert(
      pathname !== '/terms' && pathname !== '/privacy',
      `Sitemap must exclude "${pathname}" while legalPublished is false`
    );
  }
  assert(
    !sitemapPaths.has(pathname),
    `Duplicate sitemap path: "${pathname}"`
  );
  sitemapPaths.add(pathname);

  assert(
    indexablePaths.has(pathname),
    `Sitemap path "${pathname}" is not in expected indexable routes`
  );
}

for (const expectedPath of indexablePaths) {
  assert(
    sitemapPaths.has(expectedPath),
    `Indexable route "${expectedPath}" is missing from sitemap`
  );
}

// 4. Validate all JSON-LD payloads (site graph, entities, articles, FAQs, breadcrumbs)
const jsonLdPayloads = [...collectAllJsonLdPayloads()];

for (const record of routeRecords) {
  if (record.path !== '/') {
    jsonLdPayloads.push({
      source: `${record.path}:breadcrumb`,
      data: buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: record.renderedTitle, path: record.path },
      ]),
    });
  }
}

for (const payload of jsonLdPayloads) {
  assert(
    payload.data['@context'] === 'https://schema.org',
    `${payload.source}: missing or invalid @context`
  );
  assert(
    typeof payload.data['@type'] === 'string' ||
      (Array.isArray(payload.data['@graph']) &&
        payload.data['@graph'].length > 0),
    `${payload.source}: missing @type or non-empty @graph`
  );
  inspectJsonLdValue(payload.data, '$', payload.source);
}

// Report
if (warnings.length > 0) {
  console.warn('\nSEO Warnings:');
  for (const warning of warnings) {
    console.warn(`  - ${warning}`);
  }
}

if (errors.length > 0) {
  console.error('\nGeez Tour SEO Check — FAILED');
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  console.error('');
  process.exit(1);
}

console.log('\nGeez Tour SEO Check — PASSED');
console.log('----------------------------------------');
console.log(`Routes checked : ${routeRecords.length}`);
console.log(`Sitemap URLs   : ${sitemapEntries.length}`);
console.log(`JSON-LD objects: ${jsonLdPayloads.length}`);
console.log(`Legal indexed  : ${legalPublished ? 'yes' : 'no'}`);
console.log(`Warnings       : ${warnings.length}`);
console.log('----------------------------------------\n');
