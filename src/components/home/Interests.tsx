import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Container, Section } from '@/components/layout';
import { Eyebrow, GeezNumeral } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface InterestsProps {
  content: HomeContent['interests'];
}

export function Interests({ content }: InterestsProps) {
  return (
    <Section tone="parchment-deep" ariaLabelledBy="interests-heading">
      <Container>
        <div className="space-y-3 mb-10 md:mb-12">
          <Eyebrow tone="light" className="text-green">
            {content.eyebrow}
          </Eyebrow>
          <h2
            id="interests-heading"
            className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
          >
            {content.heading}
          </h2>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
          {content.items.map((item) => (
            <Link
              key={item.numeral}
              href={item.href}
              className="group flex flex-col justify-between gap-6 rounded-[2px] border border-ink/15 bg-surface p-6 md:p-7 transition-colors duration-150 hover:border-green"
            >
              <div className="space-y-3">
                <GeezNumeral
                  value={item.numeral}
                  className="block text-2xl font-bold text-green"
                />
                <h3 className="font-display text-[24px] leading-[1.2] font-semibold text-ink group-hover:text-green transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-text-body leading-relaxed">
                  {item.text}
                </p>
              </div>

              <div className="pt-3 border-t border-parchment-deep/70 flex items-center justify-end text-ink group-hover:text-green transition-colors">
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
