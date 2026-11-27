import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Geez Tour',
    short_name: 'Geez Tour',
    start_url: '/',
    display: 'browser',
    background_color: '#F6F0E4',
    theme_color: '#1F4D3A',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
