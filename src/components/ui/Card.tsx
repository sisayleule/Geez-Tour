import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type CardTone = 'light' | 'dark';

export interface CardProps {
  children: ReactNode;
  media?: ReactNode;
  tone?: CardTone;
  className?: string;
  bodyClassName?: string;
}

export function Card({
  children,
  media,
  tone = 'light',
  className,
  bodyClassName,
}: CardProps) {
  return (
    <article
      className={cn(
        'rounded-[2px] border overflow-hidden flex flex-col',
        tone === 'light'
          ? 'bg-surface text-ink border-parchment-deep'
          : 'bg-ink-deep text-parchment border-parchment/15',
        className
      )}
    >
      {media && <div className="w-full shrink-0">{media}</div>}
      <div className={cn('p-6 md:p-7 flex-1', bodyClassName)}>{children}</div>
    </article>
  );
}
