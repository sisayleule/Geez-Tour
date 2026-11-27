import type { JournalPost } from '@/types';

export const journalPageContent = {
  seo: {
    title: 'Ethiopia Travel Journal | Guides and Planning Notes',
    description:
      'Practical guides for planning an Ethiopia journey: seasons, festivals, coffee, layovers and more.',
  },
  breadcrumb: {
    home: 'Home',
    journal: 'Journal',
  },
  eyebrow: 'Journal',
  heading: 'Notes from the road',
  intro: 'Practical guides to help you plan your Ethiopia journey.',
  emptyText: 'New articles are on the way.',
  readArticleLabel: 'Read article',
  readingTimeSuffix: 'min read',
  keepReadingHeading: 'Keep reading',
  endCta: {
    heading: 'Ready to plan?',
    text: 'Tell us your dates and interests, and we will suggest a route.',
    buttonLabel: 'Plan Your Journey',
    buttonHref: '/plan-your-journey',
  },
} as const;

export const journalPosts: readonly JournalPost[] = [
  {
    slug: 'best-time-to-visit-ethiopia',
    title: 'The best time to visit Ethiopia',
    excerpt:
      'October to March is dry and sunny across most of the country. Here is how the seasons, the Danakil and the festivals fit together.',
    category: 'Planning',
    publishedAt: '2026-11-22',
    preset: 'earth',
    imageLabel: '[PHOTO: Highland landscape]',
    body: [
      {
        type: 'p',
        text: 'October to March is dry and sunny across most of the country, which is why most journeys are planned for these months.',
      },
      {
        type: 'h2',
        text: 'The rainy season',
      },
      {
        type: 'p',
        text: 'June to September is the main rainy season. The highlands turn green and are quieter, though some roads and trails are harder.',
      },
      {
        type: 'h2',
        text: 'The Danakil',
      },
      {
        type: 'p',
        text: 'The Danakil Depression is one of the lowest and hottest places on earth. It is best from November to February.',
      },
      {
        type: 'h2',
        text: 'Festivals',
      },
      {
        type: 'p',
        text: 'Timkat (Epiphany, about 19 January) and Meskel (Finding of the True Cross, about 27 September) are the country’s most vivid public celebrations. If you would like to travel around one, tell us and we will plan your route accordingly.',
      },
      {
        type: 'h2',
        text: 'Best season for each journey',
      },
      {
        type: 'ul',
        items: [
          'The Historic Route: October to March',
          'Simien Escarpment Trek: October to March',
          'Danakil Expedition: November to February',
          'Omo Valley and Southern Cultures: October to March',
          'Bale Mountains and Sof Omar: October to March',
          'Harar and Dire Dawa: all year',
        ],
      },
      {
        type: 'p',
        text: 'Not sure when to go? Tell us your dates and interests, and we will suggest a route.',
      },
    ],
    seo: {
      title: 'Best Time to Visit Ethiopia: Seasons, Festivals and the Danakil',
      description:
        'When to visit Ethiopia: the dry season from October to March, the rainy season, the best months for the Danakil and the Timkat and Meskel festivals.',
    },
  },
  {
    slug: 'ethiopian-coffee-ceremony-explained',
    title: 'The Ethiopian coffee ceremony, explained',
    excerpt:
      'Beans washed, roasted over charcoal and brewed in a jebena: what happens during a traditional coffee ceremony, and how to join one.',
    category: 'Culture',
    publishedAt: '2026-11-22',
    preset: 'earth',
    imageLabel: '[PHOTO: Coffee ceremony]',
    body: [
      {
        type: 'p',
        text: 'Ethiopia is the birthplace of coffee, and the coffee ceremony is where that story is told at home.',
      },
      {
        type: 'h2',
        text: 'What happens',
      },
      {
        type: 'p',
        text: 'The beans are washed, roasted over charcoal and brewed in a jebena, the traditional clay pot. The coffee is served in three rounds.',
      },
      {
        type: 'h2',
        text: 'How to join one',
      },
      {
        type: 'p',
        text: 'On The Historic Route, an optional coffee ceremony in a local home can be arranged in Lalibela. We also offer a coffee ceremony and cupping experience of two to three hours that can be added to any journey.',
      },
    ],
    seo: {
      title: 'Ethiopian Coffee Ceremony Explained | Geez Tour',
      description:
        'What happens in an Ethiopian coffee ceremony: washing, roasting over charcoal, brewing in a jebena and three rounds of coffee. How to join one.',
    },
  },
  {
    slug: 'eight-hours-in-addis-ababa',
    title: 'Eight hours in Addis Ababa: a layover plan',
    excerpt:
      'If you have six hours or more between flights, you can see the highlights of the capital. Here is how we would spend them.',
    category: 'Planning',
    publishedAt: '2026-11-22',
    preset: 'highland',
    imageLabel: '[PHOTO: Addis Ababa from Entoto]',
    body: [
      {
        type: 'p',
        text: 'If you have six hours or more, you can see the highlights of the capital.',
      },
      {
        type: 'h2',
        text: 'Six to eight hours',
      },
      {
        type: 'p',
        text: 'Airport pickup, the National Museum and Lucy, a traditional lunch, coffee at a local café, and back to the airport.',
      },
      {
        type: 'h2',
        text: 'Longer layovers',
      },
      {
        type: 'p',
        text: 'With 10 to 14 hours, add the Entoto viewpoint, Holy Trinity Cathedral and Merkato. With an overnight stay, add the Ethnological Museum and an evening of azmari music and dinner.',
      },
      {
        type: 'h2',
        text: 'Before you land',
      },
      {
        type: 'p',
        text: 'Check your visa and transit rules before you land. We will meet you at arrivals with a sign.',
      },
    ],
    seo: {
      title: 'Addis Ababa Layover Itinerary: What to Do in 8 Hours',
      description:
        'A practical layover plan for Addis Ababa: the National Museum, a traditional lunch and coffee in six to eight hours, with options for longer stays.',
    },
  },
] as const;
