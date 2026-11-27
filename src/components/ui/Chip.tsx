import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ChipTone = 'light' | 'dark';

export interface ChipProps {
  children: ReactNode;
  tone?: ChipTone;
  className?: string;
}

export function Chip({ children, tone = 'light', className }: ChipProps) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center rounded-[2px] border px-2.5 py-1 text-xs font-medium tracking-wide whitespace-nowrap shrink-0',
        tone === 'light'
          ? 'border-parchment-deep bg-parchment text-text-body'
          : 'border-parchment/25 bg-ink text-parchment',
        className
      )}
    >
      {children}
    </span>
  );
}
