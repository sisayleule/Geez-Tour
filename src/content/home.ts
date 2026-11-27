import { siteConfig } from '@/content/site';
import type { HomeContent } from '@/types';

export const homeContent: HomeContent = {
  seo: {
    title: 'Geez Tour | Private Ethiopia Tours, Culture, Trekking and Heritage',
    description:
      'Private Ethiopia tours built around you: Lalibela, Simien Mountains, Danakil, Omo Valley, Bale and Harar. Expert Ethiopian guides, honest pricing.',
  },
  hero: {
    eyebrow: 'ግዕዝ ጉዞ · Ethiopia',
    headline: siteConfig.tagline,
    subheading:
      'Rock-hewn churches, highland empires, volcanic basins and living traditions. Private journeys across Ethiopia, guided by the people who call it home.',
    primaryCta: {
      label: 'Explore Tours',
      href: '/tours',
    },
    secondaryCta: {
      label: 'Plan Your Journey',
      href: '/plan-your-journey',
    },
    facts: [
      '13 months of sunshine',
      'UNESCO World Heritage Sites across the country',
      'One calendar, one script, one story',
    ],
  },
  philosophy: {
    eyebrow: 'Our philosophy',
    heading: 'A country that rewards slow travel',
    paragraphs: [
      'Ethiopia was never colonised, kept its own calendar, and still writes in a script older than most alphabets. Almost nothing here was built for visitors, which is exactly why it feels so alive.',
      'We don’t flatten it into a package. We build one journey at a time, for you, with enough time at each place to understand it.',
    ],
    watermark: 'ግ',
  },
  signatureJourneys: {
    eyebrow: 'Signature journeys',
    heading: 'Built once, for you',
    cta: {
      label: 'View all tours',
      href: '/tours',
    },
    pricePrefix: 'From',
  },
  interests: {
    eyebrow: 'Find your journey',
    heading: 'What draws you to Ethiopia?',
    items: [
      {
        numeral: 1,
        title: 'History and heritage',
        text: 'Churches, castles and ancient capitals',
        href: '/tours?category=Cultural',
      },
      {
        numeral: 2,
        title: 'Trekking and wildlife',
        text: 'Mountains, gelada monkeys and the Ethiopian wolf',
        href: '/tours?category=Trekking',
      },
      {
        numeral: 3,
        title: 'Expeditions',
        text: 'Salt flats, sulphur terraces and lava lakes',
        href: '/tours?category=Expedition',
      },
      {
        numeral: 4,
        title: 'Nature and highlands',
        text: 'Bale, forests and caves',
        href: '/tours?category=Nature',
      },
      {
        numeral: 5,
        title: 'Experiences',
        text: 'Coffee, cooking, farms and festivals',
        href: '/experiences',
      },
      {
        numeral: 6,
        title: 'Academic and research',
        text: 'Study tours for universities and schools',
        href: '/academic',
      },
    ],
  },
  spotlight: {
    eyebrow: 'Destination spotlight',
    destinationSlug: 'lalibela',
    primaryCtaLabel: 'Explore Lalibela',
    secondaryCta: {
      label: 'See The Historic Route',
      href: '/tours/the-historic-route',
    },
  },
  destinationsSection: {
    eyebrow: 'Destinations',
    heading: 'Six Ethiopias in one country',
    href: '/destinations',
  },
  experiencesStrip: {
    eyebrow: 'Experiences',
    heading: 'Add a day that stays with you',
    slugs: ['coffee-ceremony', 'injera-kitchen', 'timkat-and-meskel'],
    cta: {
      label: 'See all experiences',
      href: '/experiences',
    },
  },
  whyGeezTour: {
    eyebrow: 'Why Geez Tour',
    heading: 'Depth over distance',
    reasons: [
      {
        title: 'Built once, for you',
        text: 'A designer shapes a single route around your dates, pace and interests, never a template.',
      },
      {
        title: 'Guides who explain',
        text: 'Trained in history, ecology and hospitality, so every stop comes with context.',
      },
      {
        title: 'One honest quote',
        text: 'Transport, guides, lodging, fees and meals itemised up front. No surprises on day six.',
      },
      {
        title: 'Travel that gives back',
        text: 'Local lodges, local drivers, fair wages, and photography only with consent.',
      },
    ],
  },
  academicBanner: {
    eyebrow: 'Academic and research',
    heading: 'Learning, in the field.',
    text: 'Geez Tour designs educational expeditions for universities, schools and research groups, with learning outcomes, ethics, logistics and documentation built into every itinerary.',
    programmes: [
      {
        title: 'Tourism and Hospitality Study Tours',
        text: 'Hotels, lodges, tour operators, destination management and community-based tourism.',
      },
      {
        title: 'Heritage and Archaeology',
        text: 'Axum, Lalibela, Gondar, Tiya and Harar with historians as guides.',
      },
      {
        title: 'Ecology and Conservation',
        text: 'Bale, Simien and the Rift Valley lakes with conservation specialists.',
      },
      {
        title: 'Cultural Studies',
        text: 'Respectful, consent-based fieldwork support in southern Ethiopia.',
      },
    ],
    cta: {
      label: 'Request an Academic Proposal',
      href: '/academic',
    },
  },
  whenToGo: {
    eyebrow: 'When to go',
    heading: 'Choose your season',
    seasons: [
      {
        label: 'October to March',
        text: 'Dry and sunny across most of the country.',
      },
      {
        label: 'June to September',
        text: 'The main rainy season: the highlands turn green and are quieter, though some roads and trails are harder.',
      },
      {
        label: 'November to February',
        text: 'The best months for the Danakil.',
      },
      {
        label: 'Festivals',
        text: 'Timkat (Epiphany, about 19 January) and Meskel (Finding of the True Cross, about 27 September) are the country’s most vivid public celebrations.',
      },
    ],
    festivalLink: {
      label: 'Plan around a festival',
      href: '/plan-your-journey',
    },
  },
  responsibleTravel: {
    eyebrow: 'Responsible travel',
    heading: 'Our promise',
    items: [
      {
        numeral: 1,
        text: 'We use local lodges, drivers and guides first.',
      },
      {
        numeral: 2,
        text: 'We never stage ceremonies for cameras. We visit living traditions with permission and respect.',
      },
      {
        numeral: 3,
        text: 'We photograph people only with consent.',
      },
      {
        numeral: 4,
        text: 'We brief every guest on dress, behaviour and tipping before arrival.',
      },
    ],
  },
  layoverBanner: {
    heading: 'Between flights? See Addis Ababa.',
    text: 'If you have six hours or more, you can see the highlights of the capital.',
    options: [
      {
        label: '6 to 8 hours',
        text: 'Airport pickup, National Museum and Lucy, a traditional lunch, coffee at a local café, return to airport.',
      },
      {
        label: '10 to 14 hours',
        text: 'Add Entoto viewpoint, Holy Trinity Cathedral and Merkato.',
      },
      {
        label: 'Overnight',
        text: 'Add the Ethnological Museum and an evening of azmari music and dinner.',
      },
    ],
    cta: {
      label: 'See the layover guide',
      href: '/layover',
    },
  },
  travellerVoices: {
    eyebrow: 'Traveller voices',
    heading: 'In their words',
    sourceLinkLabel: 'Read the original',
  },
  faqPreview: {
    eyebrow: 'Questions answered',
    heading: 'Before you ask',
    itemIndexes: [0, 2, 3, 6, 7],
    cta: {
      label: 'Read all questions',
      href: '/faq',
    },
  },
  waysToTravel: {
    eyebrow: 'Ways to travel',
    heading: 'However you like to travel',
    chips: [
      { label: 'Private', href: '/tours' },
      { label: 'Family', href: '/tours' },
      { label: 'Small Group', href: '/tours' },
      { label: 'Trekking and Expedition', href: '/tours' },
      { label: 'Academic', href: '/academic' },
    ],
  },
  moments: {
    heading: 'Moments',
    items: [
      {
        caption: 'First light on the trenches of Lalibela',
        preset: 'earth',
        imageLabel: '[PHOTO: Lalibela at dawn]',
      },
      {
        caption: 'A gelada troop at the edge of the escarpment',
        preset: 'highland',
        imageLabel: '[PHOTO: Gelada troop, Simien]',
      },
      {
        caption: 'Salt caravans crossing the Danakil at dawn',
        preset: 'ember',
        imageLabel: '[PHOTO: Danakil salt caravan]',
      },
      {
        caption: 'Coffee roasted and poured in front of you',
        preset: 'earth',
        imageLabel: '[PHOTO: Coffee ceremony]',
      },
    ],
  },
  planSteps: {
    heading: 'Plan in three steps',
    steps: [
      {
        numeral: 1,
        title: 'Tell us what you picture',
        text: 'Dates, group size, interests.',
      },
      {
        numeral: 2,
        title: 'We design your route',
        text: 'One clear quote within 48 hours.',
      },
      {
        numeral: 3,
        title: 'We handle the ground',
        text: 'You arrive and look up.',
      },
    ],
  },
  closingCta: {
    heading:
      'Ethiopia has been waiting for a few thousand years. It can wait for your dates.',
    primaryCta: {
      label: 'Plan Your Journey',
      href: '/plan-your-journey',
    },
    whatsappLabel: `WhatsApp ${siteConfig.contact.whatsapp}`,
  },
} as const;
