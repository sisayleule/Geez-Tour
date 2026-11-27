import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type SectionTone = 'parchment' | 'parchment-deep' | 'dark' | 'green';

export interface SectionProps {
  children: ReactNode;
  tone?: SectionTone;
  id?: string;
  className?: string;
  ariaLabelledBy?: string;
  'data-print-hide'?: 'true';
}

const toneClasses: Record<SectionTone, string> = {
  parchment: 'bg-parchment text-ink',
  'parchment-deep': 'bg-parchment-deep text-ink',
  dark: 'bg-ink text-parchment',
  green: 'bg-green text-parchment',
};

export function Section({
  children,
  tone = 'parchment',
  id,
  className,
  ariaLabelledBy,
  'data-print-hide': dataPrintHide,
}: SectionProps) {
  const isDark = tone === 'dark' || tone === 'green';

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      data-surface={isDark ? 'dark' : 'light'}
      data-print-hide={dataPrintHide}
      className={cn('section-geez', toneClasses[tone], className)}
    >
      {children}
    </section>
  );
}
