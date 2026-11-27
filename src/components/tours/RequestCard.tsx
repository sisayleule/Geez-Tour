import Link from 'next/link';
import { Button } from '@/components/ui';
import { toursPageContent } from '@/content/toursPage';
import { getWhatsAppHref } from '@/lib/utils';
import type { Tour } from '@/types';

export interface RequestCardProps {
  tour: Tour;
}

export function RequestCard({ tour }: RequestCardProps) {
  const { requestCard, priceUnit, factLabels } = toursPageContent.detail;
  const whatsappHref = getWhatsAppHref();
  const isExternalWhatsapp = whatsappHref.startsWith('http');

  return (
    <aside
      aria-label={requestCard.heading}
      className="lg:sticky lg:top-24 bg-surface border border-parchment-deep rounded-[2px] p-6 md:p-7 space-y-5"
    >
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-semibold text-ink">
          {requestCard.heading}
        </h2>
        <p className="text-sm text-text-muted leading-relaxed">
          {requestCard.text}
        </p>
      </div>

      <div className="pt-4 border-t border-parchment-deep space-y-1">
        <span className="block eyebrow-geez text-text-muted">
          {factLabels.from}
        </span>
        <p className="font-display text-xl font-semibold text-ink">
          {tour.priceFrom}{' '}
          <span className="font-body text-sm font-normal text-text-muted">
            {priceUnit}
          </span>
        </p>
      </div>

      <div className="space-y-3">
        <Button
          href={`/plan-your-journey?tour=${tour.slug}`}
          variant="primary"
          size="lg"
          className="w-full"
        >
          {requestCard.buttonLabel}
        </Button>

        <Link
          href={whatsappHref}
          target={isExternalWhatsapp ? '_blank' : undefined}
          rel={isExternalWhatsapp ? 'noopener noreferrer' : undefined}
          className="flex items-center justify-center min-h-[44px] text-center text-sm font-medium text-green hover:text-ink underline underline-offset-4 transition-colors py-2"
        >
          {requestCard.whatsappLabel}
        </Link>
      </div>
    </aside>
  );
}
