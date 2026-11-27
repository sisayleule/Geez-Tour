import {
  destinations,
  experiences,
  faq,
  getToursByDestination,
  regions,
  tours,
} from '../src/content';

const errors: string[] = [];

function assert(condition: boolean, message: string): void {
  if (!condition) {
    errors.push(message);
  }
}

function checkNonEmptyString(value: string, context: string): void {
  assert(typeof value === 'string' && value.trim().length > 0, `${context}: empty string`);
}

function checkNonEmptyArray<T>(arr: readonly T[], context: string): void {
  assert(Array.isArray(arr) && arr.length > 0, `${context}: empty array`);
}

function checkUniqueSlugs<T extends { readonly slug: string }>(
  items: readonly T[],
  collectionName: string
): Set<string> {
  const seen = new Set<string>();
  for (const item of items) {
    checkNonEmptyString(item.slug, `${collectionName}.slug`);
    if (seen.has(item.slug)) {
      errors.push(`${collectionName}: duplicate slug "${item.slug}"`);
    }
    seen.add(item.slug);
  }
  return seen;
}

// 1. Exact counts
assert(tours.length === 6, `Expected 6 tours, found ${tours.length}`);
assert(
  destinations.length === 12,
  `Expected 12 destinations, found ${destinations.length}`
);
assert(regions.length === 6, `Expected 6 regions, found ${regions.length}`);
assert(
  experiences.length === 6,
  `Expected 6 experiences, found ${experiences.length}`
);
assert(faq.length === 10, `Expected 10 FAQ items, found ${faq.length}`);

// 2. Unique slugs
const tourSlugs = checkUniqueSlugs(tours, 'tours');
const destinationSlugs = checkUniqueSlugs(destinations, 'destinations');
const regionSlugs = checkUniqueSlugs(regions, 'regions');
const experienceSlugs = checkUniqueSlugs(experiences, 'experiences');

// 3. Validate regions
regions.forEach((region, index) => {
  const ctx = `regions[${region.slug}]`;
  assert(
    region.numeral === index + 1,
    `${ctx}: expected numeral ${index + 1}, got ${region.numeral}`
  );
  checkNonEmptyString(region.name, `${ctx}.name`);
  checkNonEmptyString(region.places, `${ctx}.places`);
  checkNonEmptyArray(region.destinationSlugs, `${ctx}.destinationSlugs`);
  for (const destSlug of region.destinationSlugs) {
    assert(
      destinationSlugs.has(destSlug),
      `${ctx}: unknown destinationSlug "${destSlug}"`
    );
  }
});

// 4. Validate destinations
for (const destination of destinations) {
  const ctx = `destinations[${destination.slug}]`;
  checkNonEmptyString(destination.name, `${ctx}.name`);
  checkNonEmptyString(destination.summary, `${ctx}.summary`);
  checkNonEmptyString(destination.imageLabel, `${ctx}.imageLabel`);
  checkNonEmptyArray(destination.highlights, `${ctx}.highlights`);
  destination.highlights.forEach((highlight, i) =>
    checkNonEmptyString(highlight, `${ctx}.highlights[${i}]`)
  );
  if (destination.regionSlug !== null) {
    assert(
      regionSlugs.has(destination.regionSlug),
      `${ctx}: unknown regionSlug "${destination.regionSlug}"`
    );
  }
}

// 5. Validate tours
for (const tour of tours) {
  const ctx = `tours[${tour.slug}]`;
  checkNonEmptyString(tour.title, `${ctx}.title`);
  checkNonEmptyString(tour.tagline, `${ctx}.tagline`);
  checkNonEmptyString(tour.format, `${ctx}.format`);
  checkNonEmptyString(tour.bestSeason, `${ctx}.bestSeason`);
  assert(
    tour.priceFrom === '[YOUR PRICE]',
    `${ctx}: priceFrom must equal "[YOUR PRICE]", got "${tour.priceFrom}"`
  );
  checkNonEmptyString(tour.overview, `${ctx}.overview`);
  checkNonEmptyString(tour.inclusionsNote, `${ctx}.inclusionsNote`);
  checkNonEmptyString(tour.imageLabel, `${ctx}.imageLabel`);
  checkNonEmptyString(tour.seo.title, `${ctx}.seo.title`);
  checkNonEmptyString(tour.seo.description, `${ctx}.seo.description`);

  if (tour.notice) {
    checkNonEmptyString(tour.notice.title, `${ctx}.notice.title`);
    checkNonEmptyString(tour.notice.text, `${ctx}.notice.text`);
  }

  checkNonEmptyArray(tour.highlights, `${ctx}.highlights`);
  tour.highlights.forEach((h, i) =>
    checkNonEmptyString(h, `${ctx}.highlights[${i}]`)
  );

  checkNonEmptyArray(tour.included, `${ctx}.included`);
  tour.included.forEach((item, i) =>
    checkNonEmptyString(item, `${ctx}.included[${i}]`)
  );

  checkNonEmptyArray(tour.excluded, `${ctx}.excluded`);
  tour.excluded.forEach((item, i) =>
    checkNonEmptyString(item, `${ctx}.excluded[${i}]`)
  );

  checkNonEmptyArray(tour.destinationSlugs, `${ctx}.destinationSlugs`);
  for (const destSlug of tour.destinationSlugs) {
    assert(
      destinationSlugs.has(destSlug),
      `${ctx}: unknown destinationSlug "${destSlug}"`
    );
  }

  checkNonEmptyArray(tour.itinerary, `${ctx}.itinerary`);
  assert(
    tour.itinerary.length === tour.durationDays,
    `${ctx}: itinerary.length (${tour.itinerary.length}) !== durationDays (${tour.durationDays})`
  );

  tour.itinerary.forEach((dayItem, index) => {
    const expectedDay = index + 1;
    assert(
      dayItem.day === expectedDay,
      `${ctx}.itinerary[${index}]: expected day ${expectedDay}, got ${dayItem.day}`
    );
    checkNonEmptyString(
      dayItem.title,
      `${ctx}.itinerary[${index}].title`
    );
    checkNonEmptyString(
      dayItem.description,
      `${ctx}.itinerary[${index}].description`
    );
  });
}

// 6. Validate experiences
for (const experience of experiences) {
  const ctx = `experiences[${experience.slug}]`;
  checkNonEmptyString(experience.title, `${ctx}.title`);
  checkNonEmptyString(experience.duration, `${ctx}.duration`);
  checkNonEmptyString(experience.description, `${ctx}.description`);
}

// 7. Validate FAQ
const seenQuestions = new Set<string>();
faq.forEach((item, index) => {
  const ctx = `faq[${index}]`;
  checkNonEmptyString(item.question, `${ctx}.question`);
  checkNonEmptyString(item.answer, `${ctx}.answer`);
  if (seenQuestions.has(item.question)) {
    errors.push(`${ctx}: duplicate question "${item.question}"`);
  }
  seenQuestions.add(item.question);
});

// 8. Spot-check helper consistency
const gondarTours = getToursByDestination('gondar');
assert(
  gondarTours.length === 2 &&
    gondarTours.some((t) => t.slug === 'the-historic-route') &&
    gondarTours.some((t) => t.slug === 'simien-escarpment-trek'),
  'Helper check failed: getToursByDestination("gondar") must return The Historic Route and Simien Escarpment Trek'
);

if (errors.length > 0) {
  console.error('\nContent check failed with the following errors:');
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  console.error('');
  process.exit(1);
}

console.log('\nGeez Tour Content Check — PASSED');
console.log('----------------------------------------');
console.log(`Regions      : ${regionSlugs.size}`);
console.log(`Destinations : ${destinationSlugs.size}`);
console.log(`Tours        : ${tourSlugs.size}`);
console.log(`Experiences  : ${experienceSlugs.size}`);
console.log(`FAQ Items    : ${faq.length}`);
console.log('----------------------------------------\n');
