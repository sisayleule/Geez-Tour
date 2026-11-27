import type { Tour } from '@/types';

export const STANDARD_EXCLUDED: readonly string[] = [
  'International flights',
  'Visa',
  'Travel insurance',
  'Tips',
  'Drinks',
  'Personal items',
] as const;

export const INCLUSIONS_NOTE = '[CONFIRM INCLUSIONS BEFORE LAUNCH]';

export const tours: readonly Tour[] = [
  {
    slug: 'the-historic-route',
    title: 'The Historic Route',
    tagline: 'Four ancient capitals, one unbroken story.',
    durationDays: 10,
    format: 'Private',
    category: 'Cultural',
    difficulty: 'Easy to moderate',
    bestSeason: 'Oct to Mar',
    priceFrom: '[YOUR PRICE]',
    overview:
      'Fly the northern circuit to the places where Ethiopian Christianity, empire and architecture took shape: the island monasteries of Lake Tana, the castles of Gondar, the stelae of Axum, and the rock-hewn churches of Lalibela. Domestic flights keep driving short, so time goes into the places, not the road.',
    highlights: [
      'Blue Nile Falls',
      'Island monasteries of Lake Tana',
      'Fasil Ghebbi, the royal enclosure of Gondar',
      'Axum’s stelae field and Church of Our Lady Mary of Zion',
      'The eleven rock-hewn churches of Lalibela, visited at dawn',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive Addis Ababa',
        description:
          'Transfer, welcome briefing and evening dinner with traditional music.',
      },
      {
        day: 2,
        title: 'Addis Ababa city day',
        description:
          'National Museum and Lucy, Holy Trinity Cathedral, Entoto hills and Merkato. Evening flight to Bahir Dar.',
      },
      {
        day: 3,
        title: 'Lake Tana and Blue Nile Falls',
        description:
          'Boat across Lake Tana to monasteries painted with centuries-old murals. Afternoon drive to Blue Nile Falls (Tis Abay).',
      },
      {
        day: 4,
        title: 'Gondar',
        description:
          'Drive to Gondar. Explore Fasil Ghebbi, Fasilides’ Bath and Debre Berhan Selassie church with its ceiling of angel faces.',
      },
      {
        day: 5,
        title: 'Gondar and flight to Axum',
        description:
          'Optional village walk or Simien viewpoint drive. Flight to Axum.',
      },
      {
        day: 6,
        title: 'Axum',
        description:
          'Northern Stelae Field, Ezana’s inscription, St Mary of Zion and the Queen of Sheba’s ruins.',
      },
      {
        day: 7,
        title: 'Flight to Lalibela',
        description: 'Afternoon visit to the northern cluster of churches.',
      },
      {
        day: 8,
        title: 'Lalibela at first light',
        description:
          'The southern cluster and Bete Giyorgis. Optional afternoon coffee ceremony in a local home.',
      },
      {
        day: 9,
        title: 'Hillside churches and return',
        description:
          'Optional Asheton Maryam or Yemrehanna Kristos. Flight to Addis Ababa.',
      },
      {
        day: 10,
        title: 'Farewell',
        description: 'Final shopping, farewell lunch and airport transfer.',
      },
    ],
    included: [
      'Private guide and vehicle',
      'Domestic flights',
      'Lodging with breakfast',
      'Entrance fees',
      'Boat trip on Lake Tana',
      'Selected meals',
      'Airport transfers',
    ],
    excluded: STANDARD_EXCLUDED,
    inclusionsNote: INCLUSIONS_NOTE,
    destinationSlugs: [
      'addis-ababa',
      'lake-tana-and-blue-nile',
      'gondar',
      'axum',
      'lalibela',
    ],
    featured: true,
    preset: 'earth',
    imageLabel: '[PHOTO: Lalibela at dawn]',
    seo: {
      title: 'The Historic Route: 10-Day Northern Ethiopia Tour',
      description:
        'A 10-day private journey through Lake Tana, Gondar, Axum and Lalibela with expert Ethiopian guides and domestic flights.',
    },
  },
  {
    slug: 'simien-escarpment-trek',
    title: 'Simien Escarpment Trek',
    tagline: 'Walk the edge of the sky.',
    durationDays: 5,
    format: 'Small group or private',
    category: 'Trekking',
    difficulty: 'Moderate',
    bestSeason: 'Oct to Mar',
    priceFrom: '[YOUR PRICE]',
    overview:
      'The Simien Mountains are a UNESCO World Heritage landscape of jagged peaks, sheer cliffs and deep valleys. On foot with a scout and cook, you meet gelada monkeys at arm’s length, scan the cliffs for walia ibex, and watch the light move across one of Africa’s great escarpments.',
    highlights: [
      'Gelada troops',
      'Walia ibex',
      'Jinbar Falls',
      'Imet Gogo viewpoint',
      'Sunrise and sunset above 3,000 m',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Gondar',
        description: 'Fly or drive to Gondar. Briefing, gear check and overnight in Gondar.',
      },
      {
        day: 2,
        title: 'Debark to Sankaber',
        description:
          'Drive to Debark, register at the park and trek to Sankaber camp via Jinbar Falls.',
      },
      {
        day: 3,
        title: 'Gich and Imet Gogo',
        description:
          'Trek to Gich and onward to Imet Gogo for sunset over the escarpment.',
      },
      {
        day: 4,
        title: 'Viewpoint and return',
        description:
          'Morning at the viewpoint, then drive back to Gondar through mountain villages.',
      },
      {
        day: 5,
        title: 'Gondar and departure',
        description: 'Gondar castles, farewell lunch and flight to Addis Ababa.',
      },
    ],
    included: [
      'Guide and transport',
      'Park entrance fees and scout',
      'Lodging in Gondar with breakfast',
      'Trek meals and camp support',
      'Transfers',
    ],
    excluded: STANDARD_EXCLUDED,
    inclusionsNote: INCLUSIONS_NOTE,
    notice: {
      title: 'Altitude',
      text: 'Altitude is high. We pace days carefully and recommend a fitness check with your doctor. Ras Dashen (4,550 m) summit extensions are available on request.',
    },
    destinationSlugs: ['gondar', 'simien-mountains'],
    featured: true,
    preset: 'highland',
    imageLabel: '[PHOTO: Simien escarpment]',
    seo: {
      title: 'Simien Mountains Trek: 5-Day Escarpment Hike',
      description:
        'Trek the Simien escarpment with a scout and cook: gelada monkeys, walia ibex, Jinbar Falls and Imet Gogo sunsets.',
    },
  },
  {
    slug: 'danakil-expedition',
    title: 'Danakil Expedition',
    tagline: 'The hottest place on earth, and the most surreal.',
    durationDays: 4,
    format: 'Small group',
    category: 'Expedition',
    difficulty: 'Demanding',
    bestSeason: 'Nov to Feb',
    priceFrom: '[YOUR PRICE]',
    overview:
      'The Danakil Depression sits below sea level in Afar territory, where tectonic plates are pulling Africa apart. You cross salt flats, walk the neon sulphur terraces of Dallol, and sleep beside the rim of Erta Ale’s lava lake. It is raw, hot and unforgettable.',
    highlights: [
      'Dallol’s acid pools',
      'Salt flats and caravans of camels',
      'Lake Afrera',
      'Night walk to the Erta Ale lava lake',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Mekelle to the Afar lowlands',
        description: 'Fly to Mekelle. Drive via Hamed Ela to the Afar lowlands.',
      },
      {
        day: 2,
        title: 'Salt flats and Dallol',
        description:
          'Salt flats and Dallol at sunrise, then an afternoon drive to the Erta Ale base.',
      },
      {
        day: 3,
        title: 'Erta Ale',
        description:
          'Night trek to the Erta Ale crater, sleep under the stars and watch sunrise over the lava.',
      },
      {
        day: 4,
        title: 'Return',
        description: 'Return to Mekelle and fly to Addis Ababa.',
      },
    ],
    included: [
      'Guide, 4x4 transport and armed escort',
      'Permits and entrance fees',
      'Camp, lodging and meals',
      'Flights to and from Mekelle',
      'Transfers',
    ],
    excluded: STANDARD_EXCLUDED,
    inclusionsNote: INCLUSIONS_NOTE,
    notice: {
      title: 'Safety',
      text: 'This region requires armed escort arranged by us, current security checks, and flexibility. We confirm route status before every departure and will offer alternatives if conditions change.',
    },
    destinationSlugs: ['danakil-depression'],
    featured: true,
    preset: 'ember',
    imageLabel: '[PHOTO: Danakil salt flats]',
    seo: {
      title: 'Danakil Expedition: 4-Day Dallol and Erta Ale Tour',
      description:
        'Cross the salt flats, walk Dallol’s sulphur terraces and sleep beside the Erta Ale lava lake on a guided 4-day expedition.',
    },
  },
  {
    slug: 'omo-valley-and-southern-cultures',
    title: 'Omo Valley and Southern Cultures',
    tagline: 'A country of many peoples.',
    durationDays: 7,
    format: 'Private',
    category: 'Cultural',
    difficulty: 'Easy to moderate',
    bestSeason: 'Oct to Mar',
    priceFrom: '[YOUR PRICE]',
    overview:
      'Southern Ethiopia is home to dozens of distinct cultures. Travel through the Rift Valley lakes, the stone-terraced Konso landscape, and the Omo Valley with respect and a guide who knows these communities. We prioritise meaningful, consent-based visits and fair local payment, never staged encounters.',
    highlights: [
      'Lake Chamo and Lake Abaya boat trip',
      'Dorze weaving village',
      'Konso Cultural Landscape (UNESCO)',
      'Key Afer Thursday market',
      'Village visits with Hamar, Karo and Mursi communities',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arba Minch and Lake Chamo',
        description:
          'Fly to Arba Minch. Boat trip on Lake Chamo to see crocodiles and hippos.',
      },
      {
        day: 2,
        title: 'Dorze and Konso',
        description: 'Dorze highlands, then drive to Konso for the terraced villages.',
      },
      {
        day: 3,
        title: 'Konso to Turmi',
        description: 'Time in Konso, then drive to Turmi.',
      },
      {
        day: 4,
        title: 'Turmi',
        description: 'Hamar village visit and Dimeka market.',
      },
      {
        day: 5,
        title: 'Omorate',
        description: 'Visit Karo and a Dassanech village.',
      },
      {
        day: 6,
        title: 'Key Afer',
        description: 'Key Afer market, then drive towards Jinka.',
      },
      {
        day: 7,
        title: 'Return',
        description: 'Return flight to Addis Ababa.',
      },
    ],
    included: [
      'Private guide and vehicle',
      'Domestic flights',
      'Lodging with breakfast',
      'Entrance and community fees',
      'Boat trip on Lake Chamo',
      'Selected meals',
    ],
    excluded: STANDARD_EXCLUDED,
    inclusionsNote: INCLUSIONS_NOTE,
    notice: {
      title: 'Ceremonies',
      text: 'Hamar bull-jumping ceremonies are not scheduled on demand. We tell you honestly what is possible on your dates.',
    },
    destinationSlugs: ['omo-valley-and-konso'],
    featured: false,
    preset: 'earth',
    imageLabel: '[PHOTO: Omo Valley market]',
    seo: {
      title: 'Omo Valley Tour: 7-Day Southern Ethiopia Cultures',
      description:
        'A respectful 7-day private journey through the Rift Valley lakes, Konso and the Omo Valley with consent-based village visits.',
    },
  },
  {
    slug: 'bale-mountains-and-sof-omar',
    title: 'Bale Mountains and Sof Omar',
    tagline: 'Africa’s great high plateau, and a river beneath the rock.',
    durationDays: 6,
    format: 'Private',
    category: 'Nature',
    difficulty: 'Easy to moderate',
    bestSeason: 'Oct to Mar',
    priceFrom: '[YOUR PRICE]',
    overview:
      'The Bale Mountains protect the largest Afro-alpine plateau in Africa. Above 4,000 m on the Sanetti Plateau, you may see the endangered Ethiopian wolf. Below, the Harenna Forest hides mountain nyala and giant forest hog. Then comes Sof Omar, a limestone cave carved by the Weyib River and sacred to local Muslims.',
    highlights: [
      'Sanetti Plateau',
      'Ethiopian wolf',
      'Mountain nyala',
      'Harenna Forest',
      'Sof Omar Cave',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Addis Ababa to Dinsho',
        description: 'Drive via the Rift Valley lakes to Dinsho.',
      },
      {
        day: 2,
        title: 'Dinsho',
        description: 'Nature walk and mountain nyala, then drive to Goba.',
      },
      {
        day: 3,
        title: 'Sanetti Plateau',
        description:
          'Sanetti Plateau and Tullu Deemtu: wolves, birds and high-altitude views.',
      },
      {
        day: 4,
        title: 'Harenna Forest',
        description: 'Harenna Forest drive and birding.',
      },
      {
        day: 5,
        title: 'Sof Omar',
        description: 'Drive to Sof Omar and explore the caves.',
      },
      {
        day: 6,
        title: 'Return',
        description: 'Return to Addis Ababa.',
      },
    ],
    included: [
      'Private guide and vehicle',
      'Park entrance fees',
      'Lodging with breakfast',
      'Selected meals',
      'Cave visit fees',
    ],
    excluded: STANDARD_EXCLUDED,
    inclusionsNote: INCLUSIONS_NOTE,
    destinationSlugs: ['bale-mountains'],
    featured: false,
    preset: 'highland',
    imageLabel: '[PHOTO: Bale Mountains]',
    seo: {
      title: 'Bale Mountains Tour: 6-Day Wolves, Forest and Sof Omar',
      description:
        'Explore Africa’s largest Afro-alpine plateau, look for the Ethiopian wolf and descend into the Sof Omar caves on a private 6-day tour.',
    },
  },
  {
    slug: 'harar-and-dire-dawa',
    title: 'Harar and Dire Dawa Cultural Tour',
    tagline: 'A walled city that still lives by its own rhythm.',
    durationDays: 3,
    format: 'Private',
    category: 'Cultural',
    difficulty: 'Easy',
    bestSeason: 'All year',
    priceFrom: '[YOUR PRICE]',
    overview:
      'Harar Jugol is a UNESCO World Heritage walled city of more than 80 mosques, a market of spices and textiles, and a famous evening ritual where hyenas are hand-fed at the city gate. Dire Dawa adds railway heritage and a very different city mood.',
    highlights: [
      'Harar Jugol on foot',
      'Shoa Gate market',
      'Rimbaud House',
      'Evening hyena feeding',
      'Dire Dawa railway quarter',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Dire Dawa to Harar',
        description:
          'Fly to Dire Dawa. Railway quarter and Kefira market, then drive to Harar.',
      },
      {
        day: 2,
        title: 'Harar Jugol',
        description:
          'Explore Harar Jugol on foot: gates, mosques, Rimbaud House, Shoa Gate market and coffee. Evening hyena feeding.',
      },
      {
        day: 3,
        title: 'Return',
        description: 'Optional Babile or camel market, then return flight.',
      },
    ],
    included: [
      'Private guide and vehicle',
      'Flights',
      'Lodging with breakfast',
      'Entrance fees',
      'Hyena-feeding fee',
    ],
    excluded: STANDARD_EXCLUDED,
    inclusionsNote: INCLUSIONS_NOTE,
    destinationSlugs: ['harar-jugol'],
    featured: false,
    preset: 'ember',
    imageLabel: '[PHOTO: Harar Jugol gate]',
    seo: {
      title: 'Harar and Dire Dawa Tour: 3-Day Walled City Journey',
      description:
        'Walk Harar Jugol, see the evening hyena feeding and explore Dire Dawa on a private 3-day cultural tour.',
    },
  },
] as const;
