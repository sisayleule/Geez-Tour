import { JsonLd } from '@/components/tours';
import { buildSiteGraphJsonLd } from '@/lib/seo';

export function SiteJsonLd() {
  return <JsonLd data={buildSiteGraphJsonLd()} />;
}
