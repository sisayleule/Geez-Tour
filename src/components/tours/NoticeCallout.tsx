import type { TourNotice } from '@/types';

export interface NoticeCalloutProps {
  notice?: TourNotice;
}

export function NoticeCallout({ notice }: NoticeCalloutProps) {
  if (!notice) {
    return null;
  }

  return (
    <aside
      aria-label={notice.title}
      className="bg-parchment-deep border-l-[3px] border-terracotta rounded-[2px] p-6 space-y-2"
    >
      <h3 className="font-display text-[20px] leading-snug font-semibold text-ink">
        {notice.title}
      </h3>
      <p className="text-sm text-text-body leading-relaxed">{notice.text}</p>
    </aside>
  );
}
