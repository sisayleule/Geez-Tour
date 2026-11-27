export const academicPageContent = {
  seo: {
    title: 'Educational Tours in Ethiopia | Study and Research Expeditions',
    description:
      'Study tours and research expeditions in Ethiopia for universities, schools and institutions: tourism and hospitality, heritage, ecology and cultural studies.',
  },
  breadcrumb: {
    home: 'Home',
    academic: 'Academic',
  },
  eyebrow: 'Academic and research',
  heading: 'Learning, in the field.',
  intro:
    'Geez Tour designs educational expeditions for universities, schools and research groups, with learning outcomes, ethics, logistics and documentation built into every itinerary.',
  founderNote: '',
  programmesHeading: 'Programme types',
  programmes: [
    {
      numeral: 1 as const,
      title: 'Tourism and Hospitality Study Tours',
      text: 'Hotels, lodges, tour operators, destination management and community-based tourism.',
    },
    {
      numeral: 2 as const,
      title: 'Heritage and Archaeology',
      text: 'Axum, Lalibela, Gondar, Tiya and Harar with historians as guides.',
    },
    {
      numeral: 3 as const,
      title: 'Ecology and Conservation',
      text: 'Bale, Simien and the Rift Valley lakes with conservation specialists.',
    },
    {
      numeral: 4 as const,
      title: 'Cultural Studies',
      text: 'Respectful, consent-based fieldwork support in southern Ethiopia.',
    },
  ],
  provideHeading: 'What we provide',
  provideItems: [
    'Learning-objective-based itineraries',
    'Expert lecturers and local guides',
    'Permits and institutional letters',
    'Group logistics and safety planning',
    'Post-trip reporting on request',
  ],
  cta: {
    heading: 'Planning a study tour?',
    text: 'Tell us your group, your learning goals and your dates, and we will prepare a proposal.',
    buttonLabel: 'Request an Academic Proposal',
    buttonHref: '/plan-your-journey?type=academic',
  },
} as const;
