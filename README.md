# Geez Tour

Marketing website for **Geez Tour** (`ግዕዝ`), an Ethiopian-led private tour company based in Addis Ababa.

> *Travel in the spirit of origins.*

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Run the production server:**
   ```bash
   npm run start
   ```

5. **Lint and type-check:**
   ```bash
   npm run lint
   ```

## Project Structure

```text
src/
  app/
    globals.css       Tailwind CSS v4 theme tokens, typography, and accessible base styles
    layout.tsx        Root Next.js App Router layout, Google Fonts, metadata, Header & Footer
    page.tsx          Temporary Phase 1 style-guide page
    not-found.tsx     404 page
  components/
    layout/           Container, Section, Header, SiteHeader, MobileMenu, Footer
    ui/               Button, Eyebrow, GeezNumeral, PlaceholderImage, Chip, Card
  content/            Typed site copy, navigation, and style-guide specimens
  lib/                cn() utility and constants
  types/              Strict TypeScript interfaces
```

## Content Architecture

All user-facing copy, navigation links, contact details, and bracketed placeholders (`[YOUR PHONE]`, `[YOUR EMAIL]`, `[YOUR NUMBER]`, `[YOUR LICENCE NUMBER]`) live in typed files inside `src/content/`. Components receive data via typed modules or props rather than hard-coding copy.

### Traveller Reviews (`src/content/reviews.ts`)

`src/content/reviews.ts` exports a typed `reviews` array (`readonly Review[]`) used by the `TravellerVoices` section on `/`. While the array is empty, the section renders nothing. **Only add real reviews that link to their source** (`sourceUrl` must point to the original published review).

## Setting up email

Inquiry submissions on `/plan-your-journey` are handled by `/api/inquiry` and delivered purely as emails via [Resend](https://resend.com) — there is no database, no admin panel, and no account system. Each submission sends two emails: a detailed notification to the Geez Tour team and a confirmation copy to the traveller.

1. **Create a Resend account and verify your sending domain:**
   - Add your domain (e.g. `geeztour.com`) in Resend and complete the DNS verification records (`SPF` and `DKIM`).
   - Create an API key with permission to send emails.

2. **Configure environment variables** (never prefix these with `NEXT_PUBLIC_`):
   - `RESEND_API_KEY`: Your Resend API key.
   - `INQUIRY_TO_EMAIL`: The Geez Tour inbox that receives new journey inquiries.
   - `INQUIRY_FROM_EMAIL`: A verified sender on your domain, e.g. `Geez Tour <hello@geeztour.com>`.

   For local development, copy `.env.example` to `.env.local` and fill in those values. In Vercel or your hosting provider, add them under **Project Settings → Environment Variables**.

3. **Testing before domain verification:**
   - Resend allows quick tests from `onboarding@resend.dev`, which only delivers to the email address registered on your Resend account. Switch `INQUIRY_FROM_EMAIL` to your verified domain address before launching.

4. **Local preview fallback & rate limiting:**
   - If `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, or `INQUIRY_FROM_EMAIL` are not set in local development (`NODE_ENV === 'development'`), `/api/inquiry` logs a redacted confirmation preview to the server terminal and returns `{ ok: true, dev: true }`.
   - In production (`NODE_ENV === 'production'`), missing email environment variables return HTTP `503`.
   - Submissions are protected by a honeypot field, a 2-second minimum form dwell check, and a best-effort in-memory IP rate limit (5 submissions per hour per IP; resets across serverless cold starts).

## Going live (SEO)

Non-production deployments are kept out of search engines by default (`robots.ts` disallows `/` and pages output `noindex, nofollow` whenever `NEXT_PUBLIC_ALLOW_INDEXING` is not `'true'`). Follow these steps when launching the live domain:

1. **Set environment variables in production:**
   - `NEXT_PUBLIC_SITE_URL=https://geeztour.com` (canonical domain, no trailing slash).
   - `NEXT_PUBLIC_ALLOW_INDEXING=true` — set this **only** in your production deployment environment, never on preview or staging branches.
   - `GOOGLE_SITE_VERIFICATION` *(optional)* — verification token if you prefer meta-tag verification in Google Search Console.

2. **Publish legal pages once real text is ready:**
   - Replace the bracketed copy in `src/content/legal.ts` and change `legalPublished` from `false` to `true` so `/terms` and `/privacy` become indexable and appear in `/sitemap.xml`.

3. **Keep content dates fresh:**
   - Update `CONTENT_UPDATED` in `src/lib/seo.ts` whenever you make material content updates across tours, destinations, or landing pages. Journal articles already emit their individual `publishedAt` dates.

4. **Submit sitemaps and verify social previews:**
   - Submit `https://geeztour.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
   - Inspect key URLs (`/`, `/tours/the-historic-route`, `/destinations/lalibela`, `/journal/best-time-to-visit-ethiopia`) using the Facebook Sharing Debugger and LinkedIn Post Inspector.
   - Run `npm run check:seo` (also included in `npm run lint`) before deploying to verify titles, descriptions, sitemap parity, and JSON-LD payloads.

5. **Add frame protection at your hosting edge:**
   - When deploying behind Vercel or another production reverse proxy outside the embedded preview environment, add `Content-Security-Policy: frame-ancestors 'self'` in your platform response header rules if you want to disallow third-party framing.

## Adding photos

Every photographic slot on the site uses `MediaImage` with typed entries from `src/content/media.ts`. Until a real photo is mapped, the slot renders the branded `PlaceholderImage` gradient automatically.

1. **Review the full list of 16 image labels and recommended sizes:**
   ```bash
   npm run docs:photos
   ```
   See `docs/PHOTO-SHOT-LIST.md` for where each label appears, suggested pixel dimensions, and the folder under `public/images/` where each photo belongs (`home/`, `tours/`, `destinations/`, `experiences/`, `journal/`, `team/`).

2. **Save optimized photo files** under `public/images/...` (JPG, WebP, or AVIF; aim for roughly `1600x1067` for landscape heroes and `1200x900` for cards, under ~250 KB after compression).

3. **Register each photo in `src/content/media.ts`:**
   Use the exact `[PHOTO: ...]` label string as the key, provide `/images/...` as `src`, write accurate descriptive `alt` text, and enter the real image `width` and `height` (plus optional `focalPoint`, e.g. `'center 30%'` for portraits).

4. **Validate all mapped photos:**
   ```bash
   npm run check:media
   ```
   This check (also wired into `npm run lint`) confirms that every key in `mediaMap` matches a known content label, every file exists on disk under `public/`, and all metadata is valid.

