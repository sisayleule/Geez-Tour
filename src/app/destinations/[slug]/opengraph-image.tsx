import { notFound } from 'next/navigation';
import { getDestinationBySlug, getRegions } from '@/content';
import { renderPresetSocialImage } from '@/lib/og-image';

export const alt = 'Geez Tour Ethiopia destination';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

interface DestinationOgImageProps {
  params: Promise<{ slug: string }>;
}

export default async function DestinationOpenGraphImage({
  params,
}: DestinationOgImageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const region = destination.regionSlug
    ? getRegions().find((item) => item.slug === destination.regionSlug)
    : undefined;

  return renderPresetSocialImage({
    preset: destination.preset,
    eyebrow: region?.name ?? 'Ethiopia',
    title: destination.name,
  });
}
