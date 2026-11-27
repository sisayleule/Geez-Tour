import { z } from 'zod';
import { destinations } from '@/content/destinations';
import { tours } from '@/content/tours';

export const INQUIRY_INTEREST_VALUES = [
  'historic-culture',
  'trekking-highlands',
  'omo-south',
  'danakil-expedition',
  'academic-study',
  'addis-layover',
  'custom-mix',
] as const;

export type InquiryInterest = (typeof INQUIRY_INTEREST_VALUES)[number];

export const INQUIRY_STYLE_VALUES = [
  'private-comfort',
  'adventure-expedition',
  'luxury-heritage',
  'academic-practical',
] as const;

export type InquiryStyle = (typeof INQUIRY_STYLE_VALUES)[number];

export const INQUIRY_BUDGET_VALUES = [
  'discuss-together',
  'standard-private',
  'upper-comfort',
  'bespoke-top',
] as const;

export type InquiryBudget = (typeof INQUIRY_BUDGET_VALUES)[number];

export const INQUIRY_EXPERIENCE_SLUGS = [
  'coffee-ceremony',
  'injera-kitchen',
  'tej-evening',
  'teff-farm-day',
  'run-with-champions',
  'timkat-and-meskel',
] as const;

export type InquiryExperienceSlug = (typeof INQUIRY_EXPERIENCE_SLUGS)[number];

export const INQUIRY_TYPE_VALUES = ['academic', 'layover'] as const;

export type InquiryType = (typeof INQUIRY_TYPE_VALUES)[number];

const VALID_TOUR_SLUGS = new Set<string>(tours.map((tour) => tour.slug));
const VALID_DESTINATION_SLUGS = new Set<string>(
  destinations.map((destination) => destination.slug)
);

export function sanitizeTourSlug(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }
  const trimmed = value.trim();
  return VALID_TOUR_SLUGS.has(trimmed) ? trimmed : undefined;
}

export function sanitizeDestinationSlug(
  value: string | undefined
): string | undefined {
  if (!value) {
    return undefined;
  }
  const trimmed = value.trim();
  return VALID_DESTINATION_SLUGS.has(trimmed) ? trimmed : undefined;
}

export function sanitizeExperienceSlug(
  value: string | undefined
): InquiryExperienceSlug | undefined {
  if (!value) {
    return undefined;
  }
  const trimmed = value.trim();
  return (INQUIRY_EXPERIENCE_SLUGS as readonly string[]).includes(trimmed)
    ? (trimmed as InquiryExperienceSlug)
    : undefined;
}

export function sanitizeInquiryType(
  value: string | undefined
): InquiryType | undefined {
  if (!value) {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed === 'academic' || trimmed === 'layover' ? trimmed : undefined;
}

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(254, 'Email address must be 254 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .max(40, 'Phone or WhatsApp number must be 40 characters or fewer.')
    .optional(),
  country: z
    .string()
    .trim()
    .max(80, 'Country name must be 80 characters or fewer.')
    .optional(),
  preferredDates: z
    .string()
    .trim()
    .max(120, 'Preferred dates must be 120 characters or fewer.')
    .optional(),
  travellers: z
    .number({ error: 'Please enter a number of travellers between 1 and 50.' })
    .int('Number of travellers must be a whole number.')
    .min(1, 'At least 1 traveller is required.')
    .max(
      50,
      'Maximum 50 travellers in this field; please note larger groups in your message.'
    ),
  interest: z.enum(INQUIRY_INTEREST_VALUES, {
    error: 'Please choose a main focus for your journey.',
  }),
  style: z
    .union([z.enum(INQUIRY_STYLE_VALUES), z.literal('')])
    .optional(),
  budget: z
    .union([z.enum(INQUIRY_BUDGET_VALUES), z.literal('')])
    .optional(),
  experienceSlugs: z.array(z.enum(INQUIRY_EXPERIENCE_SLUGS)).max(10).optional(),
  tourSlug: z
    .string()
    .trim()
    .max(100)
    .optional()
    .transform((value) => sanitizeTourSlug(value)),
  destinationSlug: z
    .string()
    .trim()
    .max(100)
    .optional()
    .transform((value) => sanitizeDestinationSlug(value)),
  inquiryType: z
    .string()
    .trim()
    .max(40)
    .optional()
    .transform((value) => sanitizeInquiryType(value)),
  extraDetails: z
    .string()
    .trim()
    .max(600, 'Additional details must be 600 characters or fewer.')
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a few notes about your plans (at least 10 characters).')
    .max(2000, 'Your message must be 2000 characters or fewer.'),
  consent: z
    .boolean()
    .refine(
      (value) => value === true,
      'Please confirm that we may contact you by email or WhatsApp regarding this inquiry.'
    ),
  company_website: z.string().max(200).optional(),
  startedAt: z.number().finite().nonnegative(),
  sourceUrl: z.string().trim().max(300).optional(),
});

export type InquiryFormValues = z.input<typeof inquirySchema>;
export type ValidatedInquiry = z.output<typeof inquirySchema>;

export function normalizeRawInquiryInput(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return raw;
  }

  const record = raw as Record<string, unknown>;
  const rawTravellers = record.travellers;
  let travellers = rawTravellers;

  if (typeof rawTravellers === 'string' && rawTravellers.trim().length > 0) {
    const parsed = Number(rawTravellers.trim());
    if (Number.isFinite(parsed)) {
      travellers = parsed;
    }
  }

  const rawStartedAt = record.startedAt;
  let startedAt = rawStartedAt;
  if (typeof rawStartedAt === 'string' && rawStartedAt.trim().length > 0) {
    const parsed = Number(rawStartedAt.trim());
    if (Number.isFinite(parsed)) {
      startedAt = parsed;
    }
  }

  let consent = record.consent;
  if (typeof consent === 'string') {
    consent = consent === 'true' || consent === 'on' || consent === '1';
  }

  let experienceSlugs = record.experienceSlugs;
  if (typeof experienceSlugs === 'string') {
    experienceSlugs = experienceSlugs ? [experienceSlugs] : [];
  }

  return {
    ...record,
    travellers,
    startedAt,
    consent,
    experienceSlugs,
  };
}
