'use client';

import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import { Button, Eyebrow } from '@/components/ui';
import { Container } from '@/components/layout';
import type { HomeContent } from '@/types';

interface HeroContentProps {
  content: HomeContent['hero'];
}

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.25,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

const eyebrowVariant: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

const subheadingVariant: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: EASE },
  },
};

const buttonsVariant: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: EASE },
  },
};

const factsVariant: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: 0.1 },
  },
};

export function HeroContent({ content }: HeroContentProps) {
  return (
    <>
      <div className="relative z-10 flex-1 flex items-center justify-center py-10 mt-16 w-full">
        <Container className="w-full">
          <motion.div
            className="space-y-6 text-center flex flex-col items-center w-full"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={eyebrowVariant}>
              <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            </motion.div>

            <motion.h1
              id="home-hero-title"
              className="font-display text-[clamp(44px,7vw,92px)] leading-[1.03] font-semibold text-parchment w-full max-w-[900px] mx-auto"
              variants={fadeUp}
            >
              {content.headline}
            </motion.h1>

            <motion.p
              className="text-[18px] sm:text-[20px] leading-[1.55] text-parchment-soft w-full max-w-[620px] mx-auto"
              variants={subheadingVariant}
            >
              {content.subheading}
            </motion.p>

            <motion.div
              className="pt-2 flex flex-wrap justify-center items-center gap-4"
              variants={buttonsVariant}
            >
              <Button href={content.primaryCta.href} variant="primary" size="lg">
                {content.primaryCta.label}
              </Button>
              <Button
                href={content.secondaryCta.href}
                variant="outline"
                tone="dark"
                size="lg"
              >
                {content.secondaryCta.label}
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </div>

      <motion.div
        className="relative z-10 border-t border-parchment/20 bg-ink/35 backdrop-blur-[2px]"
        variants={factsVariant}
        initial="hidden"
        animate="show"
      >
        <Container>
          <ul className="py-4 md:py-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-6 text-[14px] text-parchment-soft text-center">
            {content.facts.map((fact) => (
              <li key={fact} className="leading-snug">
                {fact}
              </li>
            ))}
          </ul>
        </Container>
      </motion.div>
    </>
  );
}
