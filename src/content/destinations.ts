import type { Destination } from '@/types';

export const destinations: readonly Destination[] = [
  {
    slug: 'lalibela',
    name: 'Lalibela',
    regionSlug: 'sacred-north',
    summary:
      'A 12th-century complex of eleven churches cut downward into volcanic rock, still a place of daily worship. Go at dawn, when priests chant and pilgrims arrive.',
    highlights: [
      'Bete Giyorgis',
      'Northern and southern clusters',
      'Asheton Maryam',
    ],
    preset: 'earth',
    imageLabel: '[PHOTO: Lalibela at dawn]',
  },
  {
    slug: 'simien-mountains',
    name: 'Simien Mountains',
    regionSlug: 'roof-of-africa',
    summary:
      'Sheer escarpments, gelada baboons and walia ibex. Best for trekking, photography and high-altitude silence.',
    highlights: ['Imet Gogo', 'Jinbar Falls', 'Chenek'],
    preset: 'highland',
    imageLabel: '[PHOTO: Simien escarpment]',
  },
  {
    slug: 'gondar',
    name: 'Gondar',
    regionSlug: 'sacred-north',
    summary:
      'Ethiopia’s 17th-century imperial capital, with a castle-style royal enclosure unlike anything else in Africa.',
    highlights: [
      'Fasil Ghebbi',
      'Fasilides’ Bath',
      'Debre Berhan Selassie',
    ],
    preset: 'earth',
    imageLabel: '[PHOTO: Fasil Ghebbi, Gondar]',
  },
  {
    slug: 'axum',
    name: 'Axum',
    regionSlug: 'sacred-north',
    summary:
      'The seat of Ethiopia’s earliest great empire. Granite stelae, ancient inscriptions and the sacred Church of Our Lady Mary of Zion.',
    highlights: [
      'Northern Stelae Field',
      'Church of Our Lady Mary of Zion',
      'Ezana’s inscription',
    ],
    preset: 'earth',
    imageLabel: '[PHOTO: Axum stelae field]',
  },
  {
    slug: 'lake-tana-and-blue-nile',
    name: 'Lake Tana and Blue Nile',
    regionSlug: 'sacred-north',
    summary:
      'Ethiopia’s largest lake, scattered with painted island monasteries, and the dramatic Tis Abay falls.',
    highlights: ['Island monasteries', 'Blue Nile Falls (Tis Abay)'],
    preset: 'highland',
    imageLabel: '[PHOTO: Lake Tana monastery]',
  },
  {
    slug: 'gheralta',
    name: 'Gheralta',
    regionSlug: 'sacred-north',
    summary:
      'Cliff churches in Tigray, carved into sandstone pillars and reached by scrambling paths.',
    highlights: ['Abuna Yemata Guh', 'Maryam Korkor'],
    preset: 'ember',
    imageLabel: '[PHOTO: Gheralta cliff church]',
  },
  {
    slug: 'danakil-depression',
    name: 'Danakil Depression',
    regionSlug: 'burning-basin',
    summary:
      'One of the lowest and hottest places on earth. Colour, salt, sulphur and lava.',
    highlights: [
      'Dallol’s acid pools',
      'Salt flats and camel caravans',
      'Erta Ale lava lake',
    ],
    preset: 'ember',
    imageLabel: '[PHOTO: Danakil salt flats]',
  },
  {
    slug: 'omo-valley-and-konso',
    name: 'Omo Valley and Konso',
    regionSlug: 'living-south',
    summary:
      'Diverse cultures, markets and stone-walled terraces. Visited with care and permission.',
    highlights: [
      'Konso Cultural Landscape',
      'Key Afer market',
      'Village visits with consent',
    ],
    preset: 'earth',
    imageLabel: '[PHOTO: Omo Valley market]',
  },
  {
    slug: 'bale-mountains',
    name: 'Bale Mountains',
    regionSlug: 'wild-highlands',
    summary:
      'Afro-alpine plateau, Ethiopian wolf, forest and wild camping.',
    highlights: [
      'Sanetti Plateau',
      'Ethiopian wolf',
      'Harenna Forest',
      'Sof Omar Cave',
    ],
    preset: 'highland',
    imageLabel: '[PHOTO: Bale Mountains]',
  },
  {
    slug: 'harar-jugol',
    name: 'Harar Jugol',
    regionSlug: 'walled-city',
    summary:
      'A walled Islamic city and UNESCO site, famed for coffee, markets and hyena feeding.',
    highlights: [
      'Over 80 mosques',
      'Shoa Gate market',
      'Evening hyena feeding',
    ],
    preset: 'ember',
    imageLabel: '[PHOTO: Harar Jugol gate]',
  },
  {
    slug: 'bishoftu-and-wonchi',
    name: 'Bishoftu and Wonchi',
    regionSlug: null,
    summary:
      'Volcanic crater lakes close to Addis Ababa, ideal for short getaways, birding and lakeside lodges.',
    highlights: ['Crater lakes', 'Birding', 'Lakeside lodges'],
    preset: 'highland',
    imageLabel: '[PHOTO: Bishoftu crater lake]',
  },
  {
    slug: 'addis-ababa',
    name: 'Addis Ababa',
    regionSlug: null,
    summary:
      'A rapidly growing capital with museums, markets, cafés and a deep café culture.',
    highlights: [
      'National Museum (home of the ‘Lucy’ fossil)',
      'Entoto Park',
      'Merkato',
    ],
    preset: 'earth',
    imageLabel: '[PHOTO: Addis Ababa from Entoto]',
  },
] as const;
