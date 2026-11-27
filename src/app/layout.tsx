import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter, Noto_Sans_Ethiopic } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer, SiteHeader, WhatsAppButton } from '@/components/layout';
import { SiteJsonLd } from '@/components/seo';
import { uiLabels } from '@/content/site';
import { allowIndexing, siteUrl } from '@/lib/seo';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['700'],
  variable: '--font-geez',
  display: 'swap',
});

const googleSiteVerification =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export const viewport: Viewport = {
  themeColor: '#F6F0E4',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Geez Tour',
  title: {
    default: 'Geez Tour | Private Ethiopia Tours, Culture, Trekking and Heritage',
    template: '%s | Geez Tour',
  },
  description:
    'Private journeys through the land of origins. Ethiopian-led cultural, heritage, and highland tours based in Addis Ababa.',
  robots: {
    index: allowIndexing,
    follow: allowIndexing,
  },
  openGraph: {
    siteName: 'Geez Tour',
    title: 'Geez Tour | Private Ethiopia Tours, Culture, Trekking and Heritage',
    description:
      'Private journeys through the land of origins. Ethiopian-led cultural, heritage, and highland tours based in Addis Ababa.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  verification: googleSiteVerification
    ? { google: googleSiteVerification }
    : undefined,
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${inter.variable} ${notoSansEthiopic.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-parchment text-ink">
        <SiteJsonLd />
        <a href="#main" className="skip-to-main">
          {uiLabels.skipToMain}
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
