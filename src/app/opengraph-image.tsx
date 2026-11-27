import { renderBrandSocialImage } from '@/lib/og-image';

export const alt = 'Geez Tour — Travel in the spirit of origins.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return renderBrandSocialImage();
}
