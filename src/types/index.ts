export interface NavLink {
  label: string;
  href: string;
}

export interface SiteContact {
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
}

export interface SiteSocialLinks {
  instagram: string;
  facebook: string;
  linkedin: string;
  youtube: string;
}

export interface SiteConfig {
  name: string;
  geezName: string;
  tagline: string;
  footerDescription: string;
  licenceLine: string;
  copyrightName: string;
  contact: SiteContact;
  social: SiteSocialLinks;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export type PlaceholderPreset = 'earth' | 'highland' | 'ember';

export interface SwatchToken {
  name: string;
  token: string;
  hex: string;
  usage: string;
  bgClass: string;
  textClass: string;
  borderClass?: string;
}

export type TourCategory = 'Cultural' | 'Trekking' | 'Expedition' | 'Nature';

export type Difficulty =
  | 'Easy'
  | 'Easy to moderate'
  | 'Moderate'
  | 'Demanding';

export interface Region {
  readonly slug: string;
  readonly numeral: number;
  readonly name: string;
  readonly places: string;
  readonly destinationSlugs: readonly string[];
}

export interface Destination {
  readonly slug: string;
  readonly name: string;
  readonly regionSlug: string | null;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly preset: PlaceholderPreset;
  readonly imageLabel: string;
}

export interface ItineraryDay {
  readonly day: number;
  readonly title: string;
  readonly description: string;
}

export interface TourNotice {
  readonly title: string;
  readonly text: string;
}

export interface TourSeo {
  readonly title: string;
  readonly description: string;
}

export interface Tour {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly durationDays: number;
  readonly format: string;
  readonly category: TourCategory;
  readonly difficulty: Difficulty;
  readonly bestSeason: string;
  readonly priceFrom: string;
  readonly overview: string;
  readonly highlights: readonly string[];
  readonly itinerary: readonly ItineraryDay[];
  readonly included: readonly string[];
  readonly excluded: readonly string[];
  readonly inclusionsNote: string;
  readonly notice?: TourNotice;
  readonly destinationSlugs: readonly string[];
  readonly featured: boolean;
  readonly preset: PlaceholderPreset;
  readonly imageLabel: string;
  readonly seo: TourSeo;
}

export interface Experience {
  readonly slug: string;
  readonly title: string;
  readonly duration: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface TourFilterOptions {
  readonly category?: TourCategory;
  readonly difficulty?: Difficulty;
  readonly maxDays?: number;
  readonly minDays?: number;
}

export interface HomeReason {
  readonly title: string;
  readonly text: string;
}

export interface HomeMoment {
  readonly caption: string;
  readonly preset: PlaceholderPreset;
  readonly imageLabel: string;
}

export interface HomePlanStep {
  readonly numeral: 1 | 2 | 3;
  readonly title: string;
  readonly text: string;
}

export interface Review {
  readonly quote: string;
  readonly firstName: string;
  readonly country: string;
  readonly tripSlug: string;
  readonly monthYear: string;
  readonly sourceUrl: string;
}

export interface HomeInterestItem {
  readonly numeral: 1 | 2 | 3 | 4 | 5 | 6;
  readonly title: string;
  readonly text: string;
  readonly href: string;
}

export interface HomeAcademicProgramme {
  readonly title: string;
  readonly text: string;
}

export interface HomeSeasonItem {
  readonly label: string;
  readonly text: string;
}

export interface HomePromiseItem {
  readonly numeral: 1 | 2 | 3 | 4;
  readonly text: string;
}

export interface HomeLayoverOption {
  readonly label: string;
  readonly text: string;
}

export interface HomeContent {
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly subheading: string;
    readonly primaryCta: NavLink;
    readonly secondaryCta: NavLink;
    readonly facts: readonly string[];
  };
  readonly philosophy: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly paragraphs: readonly [string, string];
    readonly watermark: string;
  };
  readonly signatureJourneys: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly cta: NavLink;
    readonly pricePrefix: string;
  };
  readonly interests: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly items: readonly HomeInterestItem[];
  };
  readonly spotlight: {
    readonly eyebrow: string;
    readonly destinationSlug: string;
    readonly primaryCtaLabel: string;
    readonly secondaryCta: NavLink;
  };
  readonly destinationsSection: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly href: string;
  };
  readonly experiencesStrip: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly slugs: readonly string[];
    readonly cta: NavLink;
  };
  readonly whyGeezTour: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly reasons: readonly HomeReason[];
  };
  readonly academicBanner: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly text: string;
    readonly programmes: readonly HomeAcademicProgramme[];
    readonly cta: NavLink;
  };
  readonly whenToGo: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly seasons: readonly HomeSeasonItem[];
    readonly festivalLink: NavLink;
  };
  readonly responsibleTravel: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly items: readonly HomePromiseItem[];
  };
  readonly layoverBanner: {
    readonly heading: string;
    readonly text: string;
    readonly options: readonly HomeLayoverOption[];
    readonly cta: NavLink;
  };
  readonly travellerVoices: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly sourceLinkLabel: string;
  };
  readonly faqPreview: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly itemIndexes: readonly number[];
    readonly cta: NavLink;
  };
  readonly waysToTravel: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly chips: readonly NavLink[];
  };
  readonly moments: {
    readonly heading: string;
    readonly items: readonly HomeMoment[];
  };
  readonly planSteps: {
    readonly heading: string;
    readonly steps: readonly HomePlanStep[];
  };
  readonly closingCta: {
    readonly heading: string;
    readonly primaryCta: NavLink;
    readonly whatsappLabel: string;
  };
}

export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly languages: string;
  readonly line: string;
  readonly imageLabel: string;
}

export type JournalBlock =
  | { readonly type: 'p'; readonly text: string }
  | { readonly type: 'h2'; readonly text: string }
  | { readonly type: 'ul'; readonly items: readonly string[] };

export interface JournalPost {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly category: string;
  readonly publishedAt: string;
  readonly preset: PlaceholderPreset;
  readonly imageLabel: string;
  readonly body: readonly JournalBlock[];
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
}

export interface MediaEntry {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly focalPoint?: string;
  readonly credit?: string;
}

