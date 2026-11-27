import { Minus, Plus } from 'lucide-react';
import { Container, Section } from '@/components/layout';
import { Button, Eyebrow } from '@/components/ui';
import type { FaqItem, HomeContent } from '@/types';

export interface FaqPreviewProps {
  content: HomeContent['faqPreview'];
  items: readonly FaqItem[];
}

export function FaqPreview({ content, items }: FaqPreviewProps) {
  return (
    <Section tone="parchment-deep" ariaLabelledBy="faq-preview-heading">
      <Container>
        <div className="max-w-3xl">
          <div className="space-y-3 mb-10">
            <Eyebrow tone="light" className="text-green">
              {content.eyebrow}
            </Eyebrow>
            <h2
              id="faq-preview-heading"
              className="font-display text-3xl sm:text-4xl md:text-[42px] font-semibold text-ink"
            >
              {content.heading}
            </h2>
          </div>

          <div className="space-y-3">
            {items.map((item, index) => (
              <details
                key={item.question}
                open={index === 0}
                className="group rounded-[2px] border border-ink/15 border-l-2 border-l-transparent open:border-l-green bg-surface transition-colors"
              >
                <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 font-display text-lg sm:text-xl font-semibold text-ink hover:text-green focus-visible:outline-2 focus-visible:outline-green focus-visible:outline-offset-2 rounded-[2px]">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 inline-flex items-center justify-center h-7 w-7 rounded-[2px] border border-parchment-deep text-green"
                  >
                    <Plus size={16} className="group-open:hidden" />
                    <Minus size={16} className="hidden group-open:block" />
                  </span>
                </summary>
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-parchment-deep/60 text-sm sm:text-base text-text-body leading-relaxed">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-8">
            <Button
              href={content.cta.href}
              variant="ghost"
              tone="light"
              size="lg"
            >
              {content.cta.label}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
