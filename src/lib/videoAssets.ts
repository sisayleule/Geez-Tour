import fs from 'node:fs';
import path from 'node:path';

export interface VideoAssets {
  hasMp4: boolean;
  hasWebm: boolean;
  hasPoster: boolean;
  mp4Url?: string;
}

export function getHeroVideoAssets(): VideoAssets {
  // Support external video hosting via env var (e.g. Cloudflare R2, S3, Bunny CDN)
  const externalUrl = process.env.HERO_VIDEO_URL;
  if (externalUrl) {
    return {
      hasMp4: true,
      hasWebm: false,
      hasPoster: false,
      mp4Url: externalUrl,
    };
  }

  // Fall back to local file check (for local dev with hero.mp4 present)
  const videoDir = path.join(process.cwd(), 'public', 'video');
  return {
    hasMp4: fs.existsSync(path.join(videoDir, 'hero.mp4')),
    hasWebm: fs.existsSync(path.join(videoDir, 'hero.webm')),
    hasPoster: fs.existsSync(path.join(videoDir, 'hero-poster.jpg')),
  };
}
