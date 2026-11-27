'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import {
  getAllDestinations,
  getAllPostSlugs,
  getAllTourSlugs,
} from '@/lib/content-helpers';

const TOUR_SLUGS = new Set(getAllTourSlugs());
const DESTINATION_SLUGS = new Set(getAllDestinations().map((d) => d.slug));
const POST_SLUGS = new Set(getAllPostSlugs());

const OVERLAY_EXACT_ROUTES = new Set([
  '/',
  '/styleguide',
  '/tours',
  '/destinations',
  '/experiences',
  '/academic',
  '/layover',
  '/about',
  '/responsible-travel',
  '/faq',
  '/journal',
  '/terms',
  '/privacy',
  '/plan-your-journey',
  '/contact',
]);

export function SiteHeader() {
  const pathname = usePathname();
  const isKnownTourDetail =
    pathname.startsWith('/tours/') &&
    TOUR_SLUGS.has(pathname.slice('/tours/'.length));

  const isKnownDestinationDetail =
    pathname.startsWith('/destinations/') &&
    DESTINATION_SLUGS.has(pathname.slice('/destinations/'.length));

  const isKnownJournalDetail =
    pathname.startsWith('/journal/') &&
    POST_SLUGS.has(pathname.slice('/journal/'.length));

  const isOverlay =
    OVERLAY_EXACT_ROUTES.has(pathname) ||
    isKnownTourDetail ||
    isKnownDestinationDetail ||
    isKnownJournalDetail;

  return <Header variant={isOverlay ? 'overlay' : 'solid'} />;
}
