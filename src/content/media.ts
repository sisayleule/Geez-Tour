import type { MediaEntry } from '@/types';

/**
 * Map existing content `imageLabel` strings to real photo files under /public/images/.
 */
export const mediaMap: Readonly<Record<string, MediaEntry>> = {
  '[PHOTO: Lalibela at dawn]': {
    src: '/images/destinations/lalibela-dawn.jpg',
    alt: 'Bete Giyorgis rock-hewn church at dawn with mist and mountains, Lalibela, Ethiopia',
    width: 736,
    height: 1217,
    focalPoint: 'center top',
  },
  '[PHOTO: Simien escarpment]': {
    src: '/images/destinations/simien-escarpment.jpg',
    alt: 'Walia ibex and gelada baboons on the Simien Mountains escarpment',
    width: 736,
    height: 920,
    focalPoint: 'center',
  },
  '[PHOTO: Fasil Ghebbi, Gondar]': {
    src: '/images/destinations/gondar-fasil-ghebbi.jpg',
    alt: 'Fasil Ghebbi royal castle, Gondar, Ethiopia',
    width: 1200,
    height: 1500,
    focalPoint: 'center',
  },
  '[PHOTO: Lake Tana monastery]': {
    src: '/images/destinations/blue-nile-falls.jpg',
    alt: 'Blue Nile Falls (Tis Abay) with sunrays breaking through clouds, Ethiopia',
    width: 1100,
    height: 573,
    focalPoint: 'center',
  },
  '[PHOTO: Addis Ababa from Entoto]': {
    src: '/images/destinations/addis-ababa-night.jpg',
    alt: 'Addis Ababa skyline at night with the Ethiopian flag illuminated on a tower',
    width: 735,
    height: 490,
    focalPoint: 'center',
  },
  '[PHOTO: Harar Jugol gate]': {
    src: '/images/destinations/harar-jugol-gate.jpg',
    alt: 'Tourists walking through the main gate of Harar Jugol walled city, Ethiopia',
    width: 1080,
    height: 719,
    focalPoint: 'center',
  },
  '[PHOTO: Bishoftu crater lake]': {
    src: '/images/destinations/bishoftu-lake.jpg',
    alt: 'Palm-fringed lake shore at Bishoftu with people relaxing in the water',
    width: 1200,
    height: 1703,
    focalPoint: 'center top',
  },
  '[PHOTO: Omo Valley market]': {
    src: '/images/destinations/omo-valley-people.jpg',
    alt: 'Women from the Omo Valley in traditional beaded dress, southern Ethiopia',
    width: 1000,
    height: 665,
    focalPoint: 'center',
  },
  '[PHOTO: Gelada troop, Simien]': {
    src: '/images/home/simien-gelada.jpg',
    alt: 'Gelada baboons and walia ibex on the Simien Mountains escarpment',
    width: 736,
    height: 920,
    focalPoint: 'center',
  },
  '[PHOTO: Highland landscape]': {
    src: '/images/destinations/simien-escarpment.jpg',
    alt: 'Highland escarpment landscape in the Simien Mountains, Ethiopia',
    width: 736,
    height: 920,
    focalPoint: 'center',
  },
  '[PHOTO: Coffee ceremony]': {
    src: '/images/home/omo-valley-tribe.jpg',
    alt: 'Hamar tribe women in traditional dress outside a thatched hut, Omo Valley',
    width: 736,
    height: 1217,
    focalPoint: 'center top',
  },
  '[PHOTO: Danakil salt flats]': {
    src: '/images/destinations/bishoftu-lake.jpg',
    alt: 'Palm-fringed shoreline near the Ethiopian Rift Valley',
    width: 1200,
    height: 1703,
    focalPoint: 'center top',
  },
  '[PHOTO: Danakil salt caravan]': {
    src: '/images/destinations/bishoftu-lake.jpg',
    alt: 'Palm-fringed shoreline near the Ethiopian Rift Valley',
    width: 1200,
    height: 1703,
    focalPoint: 'center top',
  },
  '[PHOTO: Bale Mountains]': {
    src: '/images/destinations/simien-escarpment.jpg',
    alt: 'Mountain landscape with wildlife in the Ethiopian highlands',
    width: 736,
    height: 920,
    focalPoint: 'center',
  },
  '[PHOTO: Gheralta cliff church]': {
    src: '/images/destinations/lalibela-dawn.jpg',
    alt: 'Bete Giyorgis rock-hewn church at dawn with mist and mountains, Lalibela, Ethiopia',
    width: 736,
    height: 1217,
    focalPoint: 'center top',
  },
  '[PHOTO: Axum stelae field]': {
    src: '/images/destinations/gondar-fasil-ghebbi.jpg',
    alt: 'Ancient stone structures in northern Ethiopia',
    width: 1200,
    height: 1500,
    focalPoint: 'center',
  },
};

export function getMedia(label: string): MediaEntry | undefined {
  return mediaMap[label];
}
