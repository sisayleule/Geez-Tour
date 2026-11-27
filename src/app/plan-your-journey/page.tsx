import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, PageBand, Section } from '@/components/layout';
import { InquiryForm } from '@/components/plan';
import { JsonLd } from '@/components/tours';
import { Button, Eyebrow } from '@/components/ui';
import { getExperiences, planPageContent, siteConfig } from '@/content';
import {
  getDestinationBySlug,
  getTourBySlug,
} from '@/lib/content-helpers';
import {
  sanitizeDestinationSlug,
  sanitizeExperienceSlug,
  sanitizeInquiryType,
  sanitizeTourSlug,
  type InquiryInterest,
} from '@/lib/inquiry-schema';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  defaultOgImages,
} from '@/lib/seo';
import { getWhatsAppHref } from '@/lib/utils';
import type { TourCategory } from '@/types';

export const metadata: Metadata = {
  title: {
    absolute: planPageContent.seo.title,
  },
  description: planPageContent.seo.description,
  openGraph: {
    title: planPageContent.seo.title,
    description: planPageContent.seo.description,
    url: absoluteUrl('/plan-your-journey'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/plan-your-journey',
  },
};

function getSingleParam(
  raw: string | string[] | undefined
): string | undefined {
  if (typeof raw === 'string') {
    return raw;
  }
  if (Array.isArray(raw) && raw.length > 0) {
    return raw[0];
  }
  return undefined;
}

function mapCategoryToInterest(category: TourCategory): InquiryInterest {
  switch (category) {
    case 'Cultural':
      return 'historic-culture';
    case 'Trekking':
      return 'trekking-highlands';
    case 'Expedition':
      return 'danakil-expedition';
    case 'Nature':
      return 'omo-south';
  }
}

function mapRegionToInterest(regionSlug: string | null): InquiryInterest {
  switch (regionSlug) {
    case 'northern-historic-circuit':
    case 'harar-and-the-east':
      return 'historic-culture';
    case 'highlands-and-trekking':
      return 'trekking-highlands';
    case 'omo-valley-and-the-south':
      return 'omo-south';
    case 'danakil-and-rift-valley':
      return 'danakil-expedition';
    case 'addis-ababa':
      return 'addis-layover';
    default:
      return 'custom-mix';
  }
}

interface PlanYourJourneyPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function getServerNow(): Promise<number> {
  return Date.now();
}

export default async function PlanYourJourneyPage({
  searchParams,
}: PlanYourJourneyPageProps) {
  const [params, serverRenderedAt] = await Promise.all([
    searchParams,
    getServerNow(),
  ]);
  const experiences = getExperiences();

  const tourParam = sanitizeTourSlug(getSingleParam(params.tour));
  const destParam = sanitizeDestinationSlug(getSingleParam(params.destination));
  const expParam = sanitizeExperienceSlug(getSingleParam(params.experience));
  const typeParam = sanitizeInquiryType(getSingleParam(params.type));
  const submittedParam = getSingleParam(params.submitted) === '1';
  const devParam = getSingleParam(params.dev) === '1';

  const matchedTour = tourParam ? getTourBySlug(tourParam) : undefined;
  const matchedDestination = destParam
    ? getDestinationBySlug(destParam)
    : undefined;

  let defaultInterest: InquiryInterest = 'custom-mix';
  if (typeParam === 'academic') {
    defaultInterest = 'academic-study';
  } else if (typeParam === 'layover') {
    defaultInterest = 'addis-layover';
  } else if (matchedTour) {
    defaultInterest = mapCategoryToInterest(matchedTour.category);
  } else if (matchedDestination) {
    defaultInterest = mapRegionToInterest(matchedDestination.regionSlug);
  }

  const queryParts: string[] = [];
  if (matchedTour) {
    queryParts.push(`tour=${matchedTour.slug}`);
  }
  if (matchedDestination) {
    queryParts.push(`destination=${matchedDestination.slug}`);
  }
  if (expParam) {
    queryParts.push(`experience=${expParam}`);
  }
  if (typeParam) {
    queryParts.push(`type=${typeParam}`);
  }
  const sourceUrl =
    queryParts.length > 0
      ? `/plan-your-journey?${queryParts.join('&')}`
      : '/plan-your-journey';

  const whatsappRaw = siteConfig.contact.whatsapp;
  const whatsappIsPlaceholder =
    whatsappRaw.includes('[') || whatsappRaw.includes(']');
  const whatsappHref = getWhatsAppHref(
    planPageContent.sidebar.whatsappPrefillMessage
  );

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: planPageContent.breadcrumb.home, path: '/' },
    { name: planPageContent.breadcrumb.current, path: '/plan-your-journey' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="plan-page-title"
        breadcrumb={[
          { label: planPageContent.breadcrumb.home, href: '/' },
          { label: planPageContent.breadcrumb.current },
        ]}
        eyebrow={planPageContent.eyebrow}
        heading={planPageContent.heading}
        intro={planPageContent.intro}
      />

      <Section tone="parchment" ariaLabelledBy="plan-form-section-heading">
        <Container>
          <h2 id="plan-form-section-heading" className="sr-only">
            {planPageContent.eyebrow}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <InquiryForm
                experiences={experiences}
                prefillTour={
                  matchedTour
                    ? { slug: matchedTour.slug, title: matchedTour.title }
                    : undefined
                }
                prefillDestination={
                  matchedDestination
                    ? {
                        slug: matchedDestination.slug,
                        name: matchedDestination.name,
                      }
                    : undefined
                }
                prefillExperienceSlug={expParam}
                prefillType={typeParam}
                defaultInterest={defaultInterest}
                sourceUrl={sourceUrl}
                serverRenderedAt={serverRenderedAt}
                initialSubmitted={submittedParam}
                initialDevMode={devParam}
              />
            </div>

            <aside
              aria-labelledby="sidebar-chat-heading"
              className="lg:col-span-4 lg:sticky lg:top-24 rounded-[2px] border border-parchment-deep bg-surface p-6 md:p-7 space-y-5"
            >
              <div className="space-y-2.5">
                <Eyebrow tone="light">Addis Ababa Desk</Eyebrow>
                <h2
                  id="sidebar-chat-heading"
                  className="font-display text-2xl font-semibold text-ink"
                >
                  {planPageContent.sidebar.heading}
                </h2>
                <p className="text-sm text-text-body leading-relaxed">
                  {planPageContent.sidebar.text}
                </p>
              </div>

              <div className="flex items-center gap-2.5 rounded-[2px] border border-parchment-deep bg-parchment/60 px-3.5 py-2.5 text-sm font-medium text-ink">
                <Clock size={16} className="text-green shrink-0" aria-hidden="true" />
                <span>{planPageContent.sidebar.responsePromise}</span>
              </div>

              <div className="space-y-3 pt-1">
                {whatsappIsPlaceholder ? (
                  <p className="text-xs text-text-muted leading-relaxed">
                    {planPageContent.sidebar.whatsappFallbackNote}
                  </p>
                ) : (
                  <Button
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    tone="light"
                    size="lg"
                    className="w-full"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle size={18} aria-hidden="true" />
                      <span>{planPageContent.sidebar.whatsappLabel}</span>
                    </span>
                  </Button>
                )}

                <div className="pt-3 border-t border-parchment-deep space-y-2 text-sm">
                  <div className="flex items-start gap-2.5 text-text-body">
                    <Mail
                      size={16}
                      className="text-green mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs uppercase tracking-[0.14em] text-text-muted">
                        {planPageContent.sidebar.directEmailLabel}
                      </span>
                      <span className="font-medium text-ink break-all">
                        {siteConfig.contact.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-text-body">
                    <Phone
                      size={16}
                      className="text-green mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs uppercase tracking-[0.14em] text-text-muted">
                        {planPageContent.sidebar.directPhoneLabel}
                      </span>
                      <span className="font-medium text-ink">
                        {siteConfig.contact.phone}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={planPageContent.sidebar.contactHref}
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 text-sm font-semibold text-green hover:text-ink underline underline-offset-4 transition-colors"
                  >
                    {planPageContent.sidebar.contactLabel}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
