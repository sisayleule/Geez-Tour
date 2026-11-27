import type { JournalBlock } from '@/types';

export interface PostBodyProps {
  blocks: readonly JournalBlock[];
}

export function PostBody({ blocks }: PostBodyProps) {
  return (
    <div className="max-w-[720px] space-y-6 text-[18px] leading-[1.75] text-text-body">
      {blocks.map((block, index) => {
        if (block.type === 'h2') {
          return (
            <h2
              key={`${index}-${block.text}`}
              className="font-display text-[30px] leading-[1.2] font-semibold text-ink pt-4"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === 'ul') {
          return (
            <ul key={index} className="space-y-2.5 pl-1">
              {block.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 rounded-full bg-green shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }

        return <p key={`${index}-${block.text.slice(0, 20)}`}>{block.text}</p>;
      })}
    </div>
  );
}
