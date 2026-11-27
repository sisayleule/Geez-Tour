import type { Metadata } from 'next';
import { Container, Section } from '@/components/layout';
import {
  Button,
  Card,
  Chip,
  Eyebrow,
  GeezNumeral,
  PlaceholderImage,
  type GeezNumeralValue,
} from '@/components/ui';
import { siteConfig } from '@/content/site';
import {
  placeholderSamples,
  styleGuideCopy,
  swatchTokens,
} from '@/content/styleGuide';

export const metadata: Metadata = {
  title: 'Style Guide',
  robots: {
    index: false,
    follow: false,
  },
};

const GEEZ_VALUES: GeezNumeralValue[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function StyleGuidePage() {
  return (
    <>
      <Section
        tone="dark"
        ariaLabelledBy="style-guide-hero-title"
        className="pt-32 pb-20 md:pt-40 md:pb-24 border-b border-parchment/10"
      >
        <Container>
          <div className="max-w-3xl space-y-6">
            <Eyebrow tone="dark">{styleGuideCopy.heroEyebrow}</Eyebrow>
            <h1
              id="style-guide-hero-title"
              className="text-4xl sm:text-5xl md:text-6xl font-semibold text-parchment tracking-tight"
            >
              {styleGuideCopy.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-parchment/85 max-w-2xl leading-relaxed">
              {styleGuideCopy.heroSubtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button href="#colour-tokens" variant="primary" size="lg">
                {styleGuideCopy.heroPrimaryCta}
              </Button>
              <Button
                href="/not-found-preview"
                prefetch={false}
                variant="outline"
                tone="dark"
                size="lg"
              >
                {styleGuideCopy.heroOutlineCta}
              </Button>
              <Button
                href="#typography-specimen"
                variant="ghost"
                tone="dark"
                size="lg"
              >
                {styleGuideCopy.heroGhostCta}
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="colour-tokens" tone="parchment" ariaLabelledBy="swatches-heading">
        <Container>
          <div className="space-y-4 mb-10">
            <Eyebrow tone="light">Colour Tokens</Eyebrow>
            <h2
              id="swatches-heading"
              className="text-3xl md:text-4xl font-semibold text-ink"
            >
              Parchment, Ink, Highland Green &amp; Ochre Gold
            </h2>
            <p className="text-text-body max-w-2xl">
              Every surface and text pairing uses CSS custom properties mapped to
              Tailwind utilities and meets WCAG AA contrast ratios.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {swatchTokens.map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-[2px] border border-parchment-deep bg-surface overflow-hidden flex flex-col"
              >
                <div
                  className={`h-24 p-4 flex items-end justify-between ${swatch.bgClass} ${swatch.textClass} ${swatch.borderClass ?? ''}`}
                >
                  <span className="text-xs font-semibold tracking-wider uppercase">
                    {swatch.hex}
                  </span>
                </div>
                <div className="p-4 space-y-1 flex-1">
                  <p className="font-display text-base font-semibold text-ink">
                    {swatch.name}
                  </p>
                  <p className="text-xs font-medium text-green">
                    {swatch.token}
                  </p>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {swatch.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section
        id="typography-specimen"
        tone="parchment-deep"
        ariaLabelledBy="typography-heading"
      >
        <Container>
          <div className="space-y-4 mb-10">
            <Eyebrow tone="light" className="text-green">
              Typography &amp; Ethiopic Script
            </Eyebrow>
            <h2
              id="typography-heading"
              className="text-3xl md:text-4xl font-semibold text-ink"
            >
              Fraunces, Inter &amp; Noto Sans Ethiopic
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-surface border border-parchment-deep rounded-[2px] p-6 md:p-8 space-y-6">
              <div className="space-y-2 pb-5 border-b border-parchment-deep">
                <span className="text-xs uppercase tracking-[0.18em] font-semibold text-text-muted">
                  Display · Fraunces (400 / 600)
                </span>
                <p className="font-display text-4xl sm:text-5xl font-semibold text-ink leading-[1.1]">
                  H1 · {siteConfig.tagline}
                </p>
              </div>

              <div className="space-y-2 pb-5 border-b border-parchment-deep">
                <h2 className="text-3xl font-semibold text-ink">
                  H2 · Private Journeys Across the Ethiopian Highlands
                </h2>
                <h3 className="text-2xl font-normal text-ink">
                  H3 · Rock-hewn sanctuaries, cloud forests, and living archives
                </h3>
                <h4 className="text-xl font-semibold text-ink">
                  H4 · Crafted in Addis Ababa with local scholars and guides
                </h4>
              </div>

              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.18em] font-semibold text-text-muted">
                  Body · Inter (400 / 500 / 600)
                </span>
                <p className="text-base text-text-body leading-relaxed max-w-prose">
                  Body prose uses Inter at 16px in warm text-body ink on
                  parchment. Generous line spacing keeps multi-day itinerary notes
                  and editorial essays effortless to read across viewports.
                </p>
                <p className="text-sm text-text-muted">
                  Muted caption text uses text-muted for dates, durations, and
                  supporting editorial notes.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface border border-parchment-deep rounded-[2px] p-6 md:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.18em] font-semibold text-text-muted">
                  Ge’ez Script · Noto Sans Ethiopic (400 / 700)
                </span>
                <p
                  lang="am"
                  className="font-geez text-2xl sm:text-3xl font-bold text-green leading-snug"
                >
                  {styleGuideCopy.geezSpecimenLine}
                </p>
                <p className="text-sm text-text-body leading-relaxed">
                  {styleGuideCopy.geezSpecimenCaption}
                </p>
              </div>

              <div className="pt-6 border-t border-parchment-deep space-y-4">
                <Eyebrow tone="light">Ge’ez Numerals (1 to 10)</Eyebrow>
                <div className="grid grid-cols-5 gap-3">
                  {GEEZ_VALUES.map((num) => (
                    <div
                      key={num}
                      className="flex flex-col items-center justify-center py-3 rounded-[2px] border border-parchment-deep bg-parchment"
                    >
                      <GeezNumeral
                        value={num}
                        className="text-2xl font-bold text-green"
                      />
                      <span className="mt-1 text-xs text-text-muted tabular-nums">
                        {num}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="parchment" ariaLabelledBy="primitives-light-heading">
        <Container>
          <div className="space-y-4 mb-10">
            <Eyebrow tone="light">UI Primitives · Light Surface</Eyebrow>
            <h2
              id="primitives-light-heading"
              className="text-3xl md:text-4xl font-semibold text-ink"
            >
              Buttons, Chips, Cards &amp; Media Placeholders
            </h2>
          </div>

          <div className="space-y-12">
            <div className="bg-surface border border-parchment-deep rounded-[2px] p-6 md:p-8 space-y-6">
              <h3 className="text-xl font-semibold text-ink">
                Button Variants &amp; Sizes (Parchment / White)
              </h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="md">
                  Primary Medium
                </Button>
                <Button variant="primary" size="lg">
                  Primary Large
                </Button>
                <Button variant="outline" tone="light" size="md">
                  Outline Medium
                </Button>
                <Button variant="outline" tone="light" size="lg">
                  Outline Large
                </Button>
                <Button variant="ghost" tone="light" size="md">
                  Ghost Medium
                </Button>
                <Button href="/tours" variant="ghost" tone="light" size="lg">
                  Ghost Large
                </Button>
              </div>

              <div className="pt-4 border-t border-parchment-deep flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted mr-2">
                  Chips:
                </span>
                <Chip tone="light">Private Journey</Chip>
                <Chip tone="light">Highland Trekking</Chip>
                <Chip tone="light">12 Days</Chip>
                <Chip tone="light">Academic Study</Chip>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {placeholderSamples.map((sample, index) => (
                <Card
                  key={sample.preset}
                  tone="light"
                  media={
                    <PlaceholderImage
                      label={sample.label}
                      preset={sample.preset}
                      aspectRatio="4/3"
                      alt={sample.label}
                    />
                  }
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Eyebrow tone="light">{sample.title}</Eyebrow>
                      <GeezNumeral
                        value={(index + 1) as GeezNumeralValue}
                        className="text-xl font-bold text-green"
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-ink">
                      {sample.label}
                    </h3>
                    <p className="text-sm text-text-muted">{sample.caption}</p>
                    <div className="pt-2">
                      <Button
                        href="/destinations"
                        variant="ghost"
                        tone="light"
                        size="md"
                      >
                        Inspect Route
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="green" ariaLabelledBy="primitives-dark-heading">
        <Container>
          <div className="space-y-4 mb-10">
            <Eyebrow tone="dark">UI Primitives · Dark &amp; Highland Green</Eyebrow>
            <h2
              id="primitives-dark-heading"
              className="text-3xl md:text-4xl font-semibold text-parchment"
            >
              Contrast Verification on Dark Surfaces
            </h2>
            <p className="text-parchment/85 max-w-2xl">
              On green and ink grounds, eyebrows switch to gold-light, outline
              buttons use a crisp parchment border, and primary CTAs keep ochre
              gold fill with dark ink text.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="md">
                  Primary Medium
                </Button>
                <Button variant="primary" size="lg">
                  Primary Large
                </Button>
                <Button variant="outline" tone="dark" size="md">
                  Outline Medium
                </Button>
                <Button variant="outline" tone="dark" size="lg">
                  Outline Large
                </Button>
                <Button variant="ghost" tone="dark" size="md">
                  Ghost Medium
                </Button>
                <Button variant="ghost" tone="dark" size="lg">
                  Ghost Large
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Chip tone="dark">UNESCO Heritage</Chip>
                <Chip tone="dark">Addis Ababa</Chip>
                <Chip tone="dark">Bespoke Guiding</Chip>
              </div>

              <div className="pt-4 border-t border-parchment/20 flex items-center gap-6">
                <GeezNumeral
                  value={1}
                  className="text-3xl font-bold text-gold-light"
                />
                <GeezNumeral
                  value={2}
                  className="text-3xl font-bold text-gold-light"
                />
                <GeezNumeral
                  value={3}
                  className="text-3xl font-bold text-gold-light"
                />
                <p className="text-sm text-parchment/80">
                  Ge’ez numerals set in Noto Sans Ethiopic with gold-light ink on
                  dark surfaces.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card
                tone="dark"
                media={
                  <PlaceholderImage
                    label="Bale Mountains cloud forest"
                    preset="highland"
                    aspectRatio="16/9"
                    alt="Bale Mountains cloud forest"
                  />
                }
              >
                <div className="space-y-3">
                  <Eyebrow tone="dark">Dark Card Specimen</Eyebrow>
                  <h3 className="text-xl font-semibold text-parchment">
                    Harenna Forest &amp; Sanetti Plateau
                  </h3>
                  <p className="text-sm text-parchment/80 leading-relaxed">
                    Dark cards sit on ink-deep with a subtle parchment hairline
                    border and readable light parchment typography.
                  </p>
                  <div className="pt-2">
                    <Button
                      href="/plan-your-journey"
                      variant="primary"
                      size="md"
                    >
                      Plan Your Journey
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
