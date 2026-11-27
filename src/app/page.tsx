import type { Metadata } from 'next';
import {
  AcademicBanner,
  ExperiencesStrip,
  FaqPreview,
  Hero,
  Interests,
  LayoverBanner,
  Moments,
  Philosophy,
  PlanStepsAndCta,
  Regions,
  ResponsibleTravel,
  SignatureJourneys,
  Spotlight,
  TravellerVoices,
  WaysToTravel,
  WhenToGo,
  WhyGeezTour,
} from '@/components/home';
import {
  getDestinationBySlug,
  getExperiences,
  getFaq,
  getFeaturedTours,
  getRegions,
  getReviews,
  homeContent,
} from '@/content';
import { absoluteUrl } from '@/lib/seo';
import { getHeroVideoAssets } from '@/lib/videoAssets';
import type { Experience, FaqItem } from '@/types';

export const metadata: Metadata = {
  title: {
    absolute: homeContent.seo.title,
  },
  description: homeContent.seo.description,
  openGraph: {
    title: homeContent.seo.title,
    description: homeContent.seo.description,
    url: absoluteUrl('/'),
    type: 'website',
  },
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const { hasMp4, hasWebm, hasPoster, mp4Url } = getHeroVideoAssets();
  const featuredTours = getFeaturedTours();
  const regions = getRegions();
  const spotlightDestination = getDestinationBySlug(
    homeContent.spotlight.destinationSlug
  );
  const allExperiences = getExperiences();
  const stripExperiences: Experience[] = homeContent.experiencesStrip.slugs
    .map((slug) => allExperiences.find((item) => item.slug === slug))
    .filter((item): item is Experience => item !== undefined);
  const allFaq = getFaq();
  const previewFaqItems: FaqItem[] = homeContent.faqPreview.itemIndexes
    .map((index) => allFaq[index])
    .filter((item): item is FaqItem => item !== undefined);
  const reviews = getReviews();

  return (
    <>
      <Hero content={homeContent.hero} hasMp4={hasMp4} hasWebm={hasWebm} hasPoster={hasPoster} mp4Url={mp4Url} />
      <Philosophy content={homeContent.philosophy} />
      <SignatureJourneys
        content={homeContent.signatureJourneys}
        tours={featuredTours}
      />
      <Interests content={homeContent.interests} />
      {spotlightDestination && (
        <Spotlight
          content={homeContent.spotlight}
          destination={spotlightDestination}
        />
      )}
      <Regions content={homeContent.destinationsSection} regions={regions} />
      <ExperiencesStrip
        content={homeContent.experiencesStrip}
        experiences={stripExperiences}
      />
      <WhyGeezTour content={homeContent.whyGeezTour} />
      <AcademicBanner content={homeContent.academicBanner} />
      <WhenToGo content={homeContent.whenToGo} />
      <Moments content={homeContent.moments} />
      <ResponsibleTravel content={homeContent.responsibleTravel} />
      <LayoverBanner content={homeContent.layoverBanner} />
      <TravellerVoices
        content={homeContent.travellerVoices}
        reviews={reviews}
      />
      <FaqPreview content={homeContent.faqPreview} items={previewFaqItems} />
      <WaysToTravel content={homeContent.waysToTravel} />
      <PlanStepsAndCta
        stepsContent={homeContent.planSteps}
        ctaContent={homeContent.closingCta}
      />
    </>
  );
}
