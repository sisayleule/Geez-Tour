import type { Experience } from '@/types';

export const experiences: readonly Experience[] = [
  {
    slug: 'coffee-ceremony',
    title: 'Coffee ceremony and cupping',
    duration: '2 to 3 hours',
    description:
      'Watch beans washed, roasted over charcoal and brewed in a jebena, three rounds of coffee, with the story of Ethiopia as coffee’s birthplace.',
  },
  {
    slug: 'injera-kitchen',
    title: 'Injera and Ethiopian kitchen',
    duration: 'Half day',
    description:
      'Learn to pour injera on the mitad and cook the stews that go with it, then share a meal the Ethiopian way.',
  },
  {
    slug: 'tej-evening',
    title: 'Tej, tella and areki evening',
    duration: 'Evening',
    description:
      'Honey wine, local beer and distilled spirit with azmari musicians.',
  },
  {
    slug: 'teff-farm-day',
    title: 'A day on a teff farm',
    duration: 'Full day',
    description:
      'Plough, plant or harvest with a farming family, depending on season.',
  },
  {
    slug: 'run-with-champions',
    title: 'Run where champions train',
    duration: 'Early morning',
    description:
      'Early morning on the forest trails of Entoto, or Bekoji, a highland town known for producing champion runners.',
  },
  {
    slug: 'timkat-and-meskel',
    title: 'Timkat and Meskel festivals',
    duration: 'Seasonal',
    description:
      'Timkat (Epiphany, about 19 January) and Meskel (Finding of the True Cross, about 27 September) are the country’s most vivid public celebrations. We help you plan around them.',
  },
] as const;
