import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type EyebrowTone = 'light' | 'dark';

export interface EyebrowProps {
  children: ReactNode;
  tone?: EyebrowTone;
  as?: 'p' | 'span' | 'div';
  className?: string;
}

export function Eyebrow({
  children,
  tone = 'light',
  as: Component = 'p',
  className,
}: EyebrowProps) {
  return (
    <Component
      className={cn(
        'eyebrow-geez',
        tone === 'light' ? 'text-terracotta' : 'text-gold-light',
        className
      )}
    >
      {children}
    </Component>
  );
}
