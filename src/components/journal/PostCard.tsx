import Link from 'next/link';
import { Chip, MediaImage } from '@/components/ui';
import { journalPageContent } from '@/content/journal';
import type { JournalPost } from '@/types';

export interface PostCardProps {
  post: JournalPost;
  headingAs?: 'h2' | 'h3';
}

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatPostDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

export function PostCard({ post, headingAs: Heading = 'h2' }: PostCardProps) {
  return (
    <Link
      href={`/journal/${post.slug}`}
      className="group flex flex-col rounded-[2px] border border-parchment-deep bg-surface overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-green"
    >
      <MediaImage
        label={post.imageLabel}
        preset={post.preset}
        alt={post.title}
        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 380px"
        className="w-full border-0 border-b border-parchment-deep"
      />
      <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Chip tone="light">{post.category}</Chip>
            <time
              dateTime={post.publishedAt}
              className="text-xs font-medium text-text-muted"
            >
              {formatPostDate(post.publishedAt)}
            </time>
          </div>

          <Heading className="font-display text-[24px] leading-[1.2] font-semibold text-ink group-hover:text-green transition-colors">
            {post.title}
          </Heading>

          <p className="text-sm text-text-body leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        <p className="pt-3 border-t border-parchment-deep/70 text-sm font-semibold text-ink inline-flex items-center gap-1.5">
          <span>{journalPageContent.readArticleLabel}</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-1"
          >
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
