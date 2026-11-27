import { Container } from '@/components/layout';
import { Button } from '@/components/ui';
import { toursPageContent } from '@/content/toursPage';
import type { Tour } from '@/types';

export interface MobileRequestBarProps {
  tour: Tour;
}

export function MobileRequestBar({ tour }: MobileRequestBarProps) {
  const { requestCard, priceUnit } = toursPageContent.detail;

  return (
    <div
      data-mobile-request-bar="true"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-parchment/98 backdrop-blur-sm border-t border-parchment-deep"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Container>
        <div className="flex items-center justify-between gap-4 py-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink truncate">
              {tour.priceFrom} {priceUnit}
            </p>
          </div>
          <Button
            href={`/plan-your-journey?tour=${tour.slug}`}
            variant="primary"
            size="md"
          >
            {requestCard.buttonLabel}
          </Button>
        </div>
      </Container>
    </div>
  );
}
