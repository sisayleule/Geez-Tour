import type { Region } from '@/types';

export const regions: readonly Region[] = [
  {
    slug: 'sacred-north',
    numeral: 1,
    name: 'The Sacred North',
    places: 'Lalibela, Axum, Gondar',
    destinationSlugs: [
      'lalibela',
      'axum',
      'gondar',
      'lake-tana-and-blue-nile',
      'gheralta',
    ],
  },
  {
    slug: 'roof-of-africa',
    numeral: 2,
    name: 'The Roof of Africa',
    places: 'Simien Mountains',
    destinationSlugs: ['simien-mountains'],
  },
  {
    slug: 'burning-basin',
    numeral: 3,
    name: 'The Burning Basin',
    places: 'Danakil Depression',
    destinationSlugs: ['danakil-depression'],
  },
  {
    slug: 'living-south',
    numeral: 4,
    name: 'The Living South',
    places: 'Omo Valley and Konso',
    destinationSlugs: ['omo-valley-and-konso'],
  },
  {
    slug: 'wild-highlands',
    numeral: 5,
    name: 'The Wild Highlands',
    places: 'Bale Mountains',
    destinationSlugs: ['bale-mountains'],
  },
  {
    slug: 'walled-city',
    numeral: 6,
    name: 'The Walled City',
    places: 'Harar Jugol',
    destinationSlugs: ['harar-jugol'],
  },
] as const;
