import fs from 'node:fs';
import path from 'node:path';
import {
  destinations,
  homeContent,
  journalPosts,
  team,
  tours,
} from '../src/content';

type CropKind = 'Card 3:2' | 'Hero 16:9' | 'Portrait 4:5';

interface ShotUsage {
  readonly label: string;
  readonly pages: Set<string>;
  readonly crops: Set<CropKind>;
  folder: 'home' | 'tours' | 'destinations' | 'journal' | 'team';
}

const shotMap = new Map<string, ShotUsage>();

function registerShot(
  label: string,
  page: string,
  crop: CropKind,
  folder: ShotUsage['folder']
): void {
  const existing = shotMap.get(label);
  if (existing) {
    existing.pages.add(page);
    existing.crops.add(crop);
    return;
  }
  shotMap.set(label, {
    label,
    pages: new Set([page]),
    crops: new Set([crop]),
    folder,
  });
}

function slugifyLabel(label: string): string {
  return label
    .replace(/^\[PHOTO:\s*/i, '')
    .replace(/\]$/i, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const spotlightDest = destinations.find(
  (dest) => dest.slug === homeContent.spotlight.destinationSlug
);
if (spotlightDest) {
  registerShot(spotlightDest.imageLabel, '/', 'Card 3:2', 'destinations');
}

for (const moment of homeContent.moments.items) {
  registerShot(moment.imageLabel, '/', 'Card 3:2', 'home');
}

for (const tour of tours) {
  if (tour.featured) {
    registerShot(tour.imageLabel, '/', 'Card 3:2', 'tours');
  }
  registerShot(tour.imageLabel, '/tours', 'Card 3:2', 'tours');
  registerShot(tour.imageLabel, `/tours/${tour.slug}`, 'Hero 16:9', 'tours');
  registerShot(tour.imageLabel, '/tours/[slug] (Related)', 'Card 3:2', 'tours');
}

for (const destination of destinations) {
  registerShot(
    destination.imageLabel,
    '/destinations',
    'Card 3:2',
    'destinations'
  );
  registerShot(
    destination.imageLabel,
    `/destinations/${destination.slug}`,
    'Hero 16:9',
    'destinations'
  );
}

for (const post of journalPosts) {
  registerShot(post.imageLabel, '/journal', 'Card 3:2', 'journal');
  registerShot(
    post.imageLabel,
    `/journal/${post.slug}`,
    'Hero 16:9',
    'journal'
  );
}

for (const member of team) {
  registerShot(member.imageLabel, '/about', 'Portrait 4:5', 'team');
}

const rows = Array.from(shotMap.values()).sort((a, b) =>
  a.label.localeCompare(b.label)
);

const lines: string[] = [
  '# Photo Shot List',
  '',
  'Generated automatically via `npm run docs:photos` from `src/content/`.',
  '',
  '## Rules for final photos',
  '',
  '- **Format:** JPG or WebP',
  '- **Dimensions:** Longest side `2400px`',
  '- **Target file size:** `300` to `500 KB` per photo',
  '- **Naming:** lowercase `kebab-case` file names placed inside the matching folder under `public/images/`',
  '- **Licensing:** Only use photos you own or have a valid commercial licence for',
  '- **Alt text:** Meaningful alt text describing what is clearly visible (at least 10 characters; never start with `"image of"` or `"photo of"`)',
  '- **Credits:** Record photographer `credit` in `src/content/media.ts` whenever required by licence or agreement',
  '',
  '## Crops',
  '',
  '- **Hero 16:9:** `2400×1350` (wide framing with space for the dark text overlay)',
  '- **Card 3:2:** `2400×1600` (landscape framing for journey, destination, journal, and moment cards)',
  '- **Portrait 4:5:** `1920×2400` (vertical portrait framing for team profiles)',
  '',
  `## Unique Photo Labels (${rows.length})`,
  '',
  '| Label | Suggested File | Recommended Crop | Pages Using It |',
  '| --- | --- | --- | --- |',
];

for (const row of rows) {
  const filename = `${slugifyLabel(row.label)}.jpg`;
  const suggestedPath = `/images/${row.folder}/${filename}`;
  const cropList = Array.from(row.crops).join(' / ');
  const pageList = Array.from(row.pages)
    .map((p) => `\`${p}\``)
    .join(', ');
  lines.push(`| ${row.label} | \`${suggestedPath}\` | ${cropList} | ${pageList} |`);
}

lines.push('');

const docsDir = path.join(process.cwd(), 'docs');
fs.mkdirSync(docsDir, { recursive: true });
const outFile = path.join(docsDir, 'PHOTO-SHOT-LIST.md');
fs.writeFileSync(outFile, `${lines.join('\n')}\n`, 'utf8');

console.log(
  `Generated docs/PHOTO-SHOT-LIST.md (${rows.length} unique image labels).`
);
