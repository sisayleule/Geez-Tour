import fs from 'node:fs';
import path from 'node:path';

export interface VideoAssets {
  hasMp4: boolean;
  hasWebm: boolean;
  hasPoster: boolean;
}

export function getHeroVideoAssets(): VideoAssets {
  const videoDir = path.join(process.cwd(), 'public', 'video');
  return {
    hasMp4: fs.existsSync(path.join(videoDir, 'hero.mp4')),
    hasWebm: fs.existsSync(path.join(videoDir, 'hero.webm')),
    hasPoster: fs.existsSync(path.join(videoDir, 'hero-poster.jpg')),
  };
}
