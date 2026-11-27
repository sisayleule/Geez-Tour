import { notFound } from 'next/navigation';
import { getPostBySlug } from '@/content';
import { renderPresetSocialImage } from '@/lib/og-image';

export const alt = 'Geez Tour Ethiopia travel journal';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

interface JournalOgImageProps {
  params: Promise<{ slug: string }>;
}

export default async function JournalOpenGraphImage({
  params,
}: JournalOgImageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return renderPresetSocialImage({
    preset: post.preset,
    eyebrow: post.category,
    title: post.title,
  });
}
