import { notFound } from 'next/navigation';
import { getTourBySlug } from '@/content';
import { renderPresetSocialImage } from '@/lib/og-image';

export const alt = 'Geez Tour private Ethiopia journey';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

interface TourOgImageProps {
  params: Promise<{ slug: string }>;
}

export default async function TourOpenGraphImage({ params }: TourOgImageProps) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  return renderPresetSocialImage({
    preset: tour.preset,
    eyebrow: `${tour.durationDays} days · ${tour.category}`,
    title: tour.title,
  });
}
