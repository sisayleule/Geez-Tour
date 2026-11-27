import { HeroVideo } from '@/components/home/HeroVideo';
import { HeroContent } from '@/components/home/HeroContent';
import type { HomeContent } from '@/types';

export interface HeroProps {
  content: HomeContent['hero'];
  hasMp4: boolean;
  hasWebm: boolean;
  hasPoster: boolean;
  mp4Url?: string;
}

export function Hero({ content, hasMp4, hasWebm, hasPoster, mp4Url }: HeroProps) {
  return (
    <section
      aria-labelledby="home-hero-title"
      data-surface="dark"
      className="relative flex min-h-[100svh] max-h-[880px] md:max-h-none md:min-h-[760px] flex-col justify-between overflow-hidden bg-ink text-parchment"
    >
      {hasPoster && (
        <link rel="preload" as="image" href="/video/hero-poster.jpg" />
      )}
      <HeroVideo hasMp4={hasMp4} hasWebm={hasWebm} hasPoster={hasPoster} mp4Url={mp4Url} />
      <HeroContent content={content} />
    </section>
  );
}
