export const destinationsPageContent = {
  seo: {
    title: 'Places to Visit in Ethiopia | Lalibela, Simien, Danakil, Omo',
    description:
      'Explore Ethiopia’s key destinations: Lalibela, the Simien Mountains, Gondar, Axum, Danakil, the Omo Valley, Bale and Harar. Find the journeys that visit each.',
  },
  breadcrumb: {
    home: 'Home',
    destinations: 'Destinations',
  },
  list: {
    eyebrow: 'Destinations',
    heading: 'Six Ethiopias in one country',
    intro:
      'From rock-hewn churches to volcanic basins, each region has its own history, landscape and pace. Choose a place to see the journeys that visit it.',
    jumpNavAria: 'Jump to region',
    nearAddisSlug: 'near-addis-ababa',
    extraGroupHeading: 'Near Addis Ababa',
    extraGroupIntro: 'Easy additions at the start or end of any journey.',
    cardLinkPrefix: 'Explore',
    bottomCta: {
      heading: 'Not sure where to start?',
      text: 'Tell us your dates and interests, and we will suggest a route.',
      buttonLabel: 'Plan Your Journey',
      buttonHref: '/plan-your-journey',
    },
  },
  detail: {
    aboutHeading: 'About this place',
    highlightsHeading: 'Highlights',
    journeysHeadingPrefix: 'Journeys that include',
    moreInPrefix: 'More in',
    planHeading: 'Plan a journey here',
    noJourneyText: (name: string): string =>
      `No fixed journey includes ${name} yet, but we can add it to any route or design one around it.`,
    requestText: (name: string): string =>
      `Tell us when you would like to go and we will shape a journey around ${name}.`,
    requestButtonLabel: 'Plan Your Journey',
  },
} as const;
