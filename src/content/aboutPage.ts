import type { TeamMember } from '@/types';

export const team: readonly TeamMember[] = [] as const;

export const aboutPageContent = {
  seo: {
    title: 'About Geez Tour | Ethiopian-Led Travel Company in Addis Ababa',
    description:
      'Geez Tour is an Ethiopian-led company in Addis Ababa designing private journeys with depth, honest planning and respect for local communities.',
  },
  breadcrumb: {
    home: 'Home',
    about: 'About',
  },
  eyebrow: 'About Geez Tour',
  heading: 'Born in Ethiopia. Built for travellers who want to understand it.',
  watermark: 'ግ',
  storyHeading: 'Our story',
  storyParagraphs: [
    'Geez Tour started with a simple frustration: Ethiopia is one of the most layered countries on earth, and most itineraries treat it like a list of photo stops. We wanted to do the opposite. Every route we design starts with a conversation, goes slower than expected, and always makes room for the person behind the place: the priest who opens the church, the farmer who roasts the coffee, the ranger who knows where the wolves hunt.',
    'We are an Ethiopian company, led by Ethiopians, trained in tourism and hospitality, and rooted in the communities we visit.',
  ],
  founderPlaceholder:
    '[ADD FOUNDER NAME, STUDIES, YEARS OF GUIDING AND YOUR PERSONAL REASON FOR STARTING THE COMPANY]',
  valuesHeading: 'What we believe',
  values: [
    {
      numeral: 1 as const,
      title: 'Depth over distance',
      text: 'Fewer places, understood properly.',
    },
    {
      numeral: 2 as const,
      title: 'People first',
      text: 'Guides, drivers, monks, farmers and artisans are partners, not scenery.',
    },
    {
      numeral: 3 as const,
      title: 'Honest planning',
      text: 'One clear quote, no surprise add-ons.',
    },
    {
      numeral: 4 as const,
      title: 'Light footprint',
      text: 'Local lodges, local hands, consent-based photography.',
    },
  ],
  promiseLink: {
    label: 'Read our responsible travel promise',
    href: '/responsible-travel',
  },
  teamHeading: 'Our team',
  cta: {
    heading: 'Let’s design your journey',
    buttonLabel: 'Plan Your Journey',
    buttonHref: '/plan-your-journey',
  },
} as const;
