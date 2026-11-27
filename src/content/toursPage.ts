import { siteConfig } from '@/content/site';
import type { Difficulty, TourCategory } from '@/types';

export type TourLengthKey = 'short' | 'medium' | 'long';

export interface TourLengthOption {
  readonly label: string;
  readonly value?: TourLengthKey;
  readonly minDays?: number;
  readonly maxDays?: number;
}

export const TOUR_CATEGORIES: readonly TourCategory[] = [
  'Cultural',
  'Trekking',
  'Expedition',
  'Nature',
] as const;

export const TOUR_DIFFICULTIES: readonly Difficulty[] = [
  'Easy',
  'Easy to moderate',
  'Moderate',
  'Demanding',
] as const;

export const TOUR_LENGTH_OPTIONS: readonly TourLengthOption[] = [
  { label: 'Any length' },
  { label: 'Up to 4 days', value: 'short', maxDays: 4 },
  { label: '5 to 7 days', value: 'medium', minDays: 5, maxDays: 7 },
  { label: '8 days or more', value: 'long', minDays: 8 },
] as const;

export const toursPageContent = {
  seo: {
    title: 'Ethiopia Tour Packages | Private and Small-Group Journeys',
    description:
      'Six private and small-group Ethiopia journeys: the historic north, Simien trekking, Danakil, Omo Valley, Bale Mountains and Harar. Built once, for you.',
  },
  breadcrumb: {
    home: 'Home',
    tours: 'Tours',
  },
  list: {
    eyebrow: 'Tours',
    heading: 'Journeys built once, for you',
    intro:
      'Every Geez Tour journey is designed around one group, never recycled from a shelf. Start with a route below, or tell us what you picture and we will shape it.',
    filterLabels: {
      style: 'Style',
      length: 'Length',
      difficulty: 'Difficulty',
    },
    allStyleLabel: 'All',
    anyDifficultyLabel: 'Any',
    formatResultCount: (count: number): string =>
      count === 1 ? '1 journey' : `${count} journeys`,
    emptyState: {
      heading: 'No journeys match those filters.',
      text: 'Try a different combination, or tell us what you picture and we will design it for you.',
      clearLabel: 'Clear filters',
      clearHref: '/tours',
      planLabel: 'Plan Your Journey',
      planHref: '/plan-your-journey',
    },
    bottomCta: {
      heading: 'Don’t see your route?',
      text: 'Every journey here can be reshaped, and new routes can be designed from scratch.',
      buttonLabel: 'Plan Your Journey',
      buttonHref: '/plan-your-journey',
    },
  },
  detail: {
    factLabels: {
      duration: 'Duration',
      style: 'Style',
      difficulty: 'Difficulty',
      bestSeason: 'Best season',
      from: 'From',
    },
    sectionHeadings: {
      overview: 'Overview',
      highlights: 'Highlights',
      itinerary: 'Day by day',
      included: 'Included',
      notIncluded: 'Not included',
      destinations: 'Destinations on this journey',
      related: 'You may also like',
    },
    dayLabel: 'Day',
    priceUnit: 'per person',
    requestCard: {
      heading: 'Request this trip',
      text: 'A real person replies within 24 hours.',
      buttonLabel: 'Request This Trip',
      whatsappLabel: `Or WhatsApp ${siteConfig.contact.whatsapp}`,
    },
  },
} as const;
