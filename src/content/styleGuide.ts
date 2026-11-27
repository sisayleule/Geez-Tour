import type { PlaceholderPreset, SwatchToken } from '@/types';

export const swatchTokens: SwatchToken[] = [
  {
    name: 'Parchment',
    token: 'bg-parchment',
    hex: '#F6F0E4',
    usage: 'Primary page canvas',
    bgClass: 'bg-parchment',
    textClass: 'text-ink',
    borderClass: 'border border-parchment-deep',
  },
  {
    name: 'Parchment Deep',
    token: 'bg-parchment-deep',
    hex: '#E4DAC5',
    usage: 'Hairline borders and soft panels',
    bgClass: 'bg-parchment-deep',
    textClass: 'text-ink',
  },
  {
    name: 'Ink',
    token: 'bg-ink',
    hex: '#1C1B19',
    usage: 'Primary text and dark bands',
    bgClass: 'bg-ink',
    textClass: 'text-parchment',
  },
  {
    name: 'Ink Deep',
    token: 'bg-ink-deep',
    hex: '#141311',
    usage: 'Footer and deepest ground',
    bgClass: 'bg-ink-deep',
    textClass: 'text-parchment',
  },
  {
    name: 'Highland Green',
    token: 'bg-green',
    hex: '#1F4D3A',
    usage: 'Primary brand and dark sections',
    bgClass: 'bg-green',
    textClass: 'text-parchment',
  },
  {
    name: 'Ochre Gold',
    token: 'bg-gold',
    hex: '#C8963E',
    usage: 'Primary buttons (ink text only)',
    bgClass: 'bg-gold',
    textClass: 'text-ink',
  },
  {
    name: 'Gold Light',
    token: 'bg-gold-light',
    hex: '#E3BE72',
    usage: 'Small accents on dark surfaces',
    bgClass: 'bg-gold-light',
    textClass: 'text-ink',
  },
  {
    name: 'Terracotta',
    token: 'bg-terracotta',
    hex: '#A8452B',
    usage: 'Eyebrow labels on parchment',
    bgClass: 'bg-terracotta',
    textClass: 'text-parchment',
  },
  {
    name: 'Text Body',
    token: 'text-text-body',
    hex: '#3E3A32',
    usage: 'Long-form prose on parchment',
    bgClass: 'bg-text-body',
    textClass: 'text-parchment',
  },
  {
    name: 'Text Muted',
    token: 'text-text-muted',
    hex: '#4A463D',
    usage: 'Captions and secondary labels',
    bgClass: 'bg-text-muted',
    textClass: 'text-parchment',
  },
];

export const placeholderSamples: Array<{
  title: string;
  preset: PlaceholderPreset;
  label: string;
  caption: string;
}> = [
  {
    title: 'Earth Gradient',
    preset: 'earth',
    label: 'Lalibela at dawn',
    caption: 'Preset: earth (#7A4B2A to #C8963E)',
  },
  {
    title: 'Highland Gradient',
    preset: 'highland',
    label: 'Simien Highlands escarpment',
    caption: 'Preset: highland (#1F4D3A to #6B8F71)',
  },
  {
    title: 'Ember Gradient',
    preset: 'ember',
    label: 'Danakil salt plains at dusk',
    caption: 'Preset: ember (#A8452B to #E0B04F)',
  },
];

export const styleGuideCopy = {
  heroEyebrow: 'Phase 1 style guide · Foundation',
  heroTitle: 'Geez Tour — Phase 1 Style Guide',
  heroSubtitle:
    'Warm parchment and ink paired with highland green and ochre gold. Scroll down to watch the overlay header transition into its solid parchment state.',
  heroPrimaryCta: 'Explore Swatches',
  heroOutlineCta: 'Preview 404 Route',
  heroGhostCta: 'View Typography',
  geezSpecimenLine: 'ግዕዝ · መነሻ · ላሊበላ · አክሱም · ሰሜን ተራሮች',
  geezSpecimenCaption:
    'Noto Sans Ethiopic (400 / 700) — Ge’ez script for brand mark, numerals, and cultural accents.',
};
