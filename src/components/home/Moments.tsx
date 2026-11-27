import { Reveal } from '@/components/home/Reveal';
import { Container, Section } from '@/components/layout';
import { MediaImage } from '@/components/ui';
import type { HomeContent } from '@/types';

export interface MomentsProps {
  content: HomeContent['moments'];
}

export function Moments({ content }: MomentsProps) {
  return (
    <Section
      tone="parchment"
      ariaLabelledBy="moments-heading"
      className="border-t border-parchment-deep"
    >
      <Container>
        <Reveal>
          <h2 id="moments-heading" className="eyebrow-geez text-terracotta mb-8">
            {content.heading}
          </h2>

          <div
            role="region"
            aria-labelledby="moments-heading"
            tabIndex={0}
            className="-mx-5 px-5 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible rounded-[2px] focus-visible:outline-2 focus-visible:outline-green"
          >
            {content.items.map((item) => (
              <figure
                key={item.caption}
                className="shrink-0 w-[76vw] max-w-[290px] snap-start md:w-auto md:max-w-none"
              >
                <MediaImage
                  label={item.imageLabel}
                  preset={item.preset}
                  alt={item.caption}
                  sizes="(max-width: 767px) 76vw, 280px"
                  className="w-full"
                />
                <figcaption className="mt-3 text-[14px] text-text-body leading-snug">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
