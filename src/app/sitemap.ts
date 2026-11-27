import type { MetadataRoute } from 'next';
import { allowIndexing, getCanonicalSitemapEntries } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing) {
    return [];
  }

  return getCanonicalSitemapEntries().map((entry) => ({
    url: entry.url,
    lastModified: entry.lastModified,
  }));
}
