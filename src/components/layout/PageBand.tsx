import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from '@/components/layout/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

export interface PageBandProps {
  titleId: string;
  breadcrumb: readonly BreadcrumbItem[];
  eyebrow?: string;
  badge?: ReactNode;
  heading: string;
  intro?: string;
  meta?: ReactNode;
}

export function PageBand({
  titleId,
  breadcrumb,
  eyebrow,
  badge,
  heading,
  intro,
  meta,
}: PageBandProps) {
  return (
    <section
      aria-labelledby={titleId}
      data-surface="dark"
      className="pt-32 pb-16 md:pt-40 md:pb-20 text-parchment"
      style={{
        backgroundImage:
          'linear-gradient(135deg, var(--color-ink) 0%, var(--color-green) 100%)',
      }}
    >
      <Container>
        <div className="max-w-3xl space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-parchment/75"
          >
            {breadcrumb.map((item, index) => {
              const isLast = index === breadcrumb.length - 1;
              return (
                <span key={item.label} className="inline-flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="inline-flex items-center min-h-[44px] md:min-h-0 px-2 -mx-2 md:px-0 md:mx-0 hover:text-gold-light transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? 'page' : undefined}
                      className={isLast ? 'text-parchment' : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                </span>
              );
            })}
          </nav>

          {badge}
          {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}

          <h1
            id={titleId}
            className="font-display text-4xl sm:text-5xl md:text-[54px] font-semibold text-parchment"
          >
            {heading}
          </h1>

          {intro && (
            <p className="text-base sm:text-lg text-parchment-soft max-w-2xl leading-relaxed">
              {intro}
            </p>
          )}

          {meta}
        </div>
      </Container>
    </section>
  );
}
