import fs from 'node:fs';
import path from 'node:path';
import {
  destinations,
  homeContent,
  journalPosts,
  mediaMap,
  team,
  tours,
} from '../src/content';

const errors: string[] = [];

function assert(condition: boolean, message: string): void {
  if (!condition) {
    errors.push(message);
  }
}

const knownLabels = new Set<string>();

for (const tour of tours) {
  knownLabels.add(tour.imageLabel);
}
for (const destination of destinations) {
  knownLabels.add(destination.imageLabel);
}
for (const moment of homeContent.moments.items) {
  knownLabels.add(moment.imageLabel);
}
for (const post of journalPosts) {
  knownLabels.add(post.imageLabel);
}
for (const member of team) {
  knownLabels.add(member.imageLabel);
}

const entries = Object.entries(mediaMap);

for (const [label, entry] of entries) {
  assert(
    knownLabels.has(label),
    `Unknown imageLabel key in mediaMap: "${label}" does not match any content imageLabel`
  );

  assert(
    typeof entry.src === 'string' && entry.src.startsWith('/images/'),
    `mediaMap["${label}"].src must start with "/images/", got "${entry.src}"`
  );

  if (typeof entry.src === 'string' && entry.src.startsWith('/images/')) {
    const filePath = path.join(
      process.cwd(),
      'public',
      entry.src.replace(/^\/+/, '')
    );
    assert(
      fs.existsSync(filePath),
      `mediaMap["${label}"]: missing file under /public -> "${entry.src}"`
    );
  }

  const trimmedAlt = typeof entry.alt === 'string' ? entry.alt.trim() : '';
  assert(
    trimmedAlt.length >= 10,
    `mediaMap["${label}"].alt must be at least 10 characters (got ${trimmedAlt.length})`
  );
  assert(
    !/^(image of|photo of)\b/i.test(trimmedAlt),
    `mediaMap["${label}"].alt must not start with "image of" or "photo of": "${trimmedAlt}"`
  );

  assert(
    typeof entry.width === 'number' &&
      Number.isFinite(entry.width) &&
      entry.width > 0,
    `mediaMap["${label}"].width must be a positive number`
  );
  assert(
    typeof entry.height === 'number' &&
      Number.isFinite(entry.height) &&
      entry.height > 0,
    `mediaMap["${label}"].height must be a positive number`
  );
}

if (errors.length > 0) {
  console.error('\nGeez Tour Media Check — FAILED');
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  console.error('');
  process.exit(1);
}

console.log('\nGeez Tour Media Check — PASSED');
console.log('----------------------------------------');
console.log(
  entries.length === 0 ? '0 photos mapped' : `${entries.length} photos mapped`
);
console.log(`Known content image labels: ${knownLabels.size}`);
console.log('----------------------------------------\n');
