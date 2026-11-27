import { GeezNumeral, type GeezNumeralValue } from '@/components/ui';

export interface AboutValueItem {
  readonly numeral: GeezNumeralValue;
  readonly title: string;
  readonly text: string;
}

export interface ValuesGridProps {
  values: readonly AboutValueItem[];
}

export function ValuesGrid({ values }: ValuesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
      {values.map((item) => (
        <div
          key={item.numeral}
          className="pt-5 border-t border-ink/15 space-y-2.5"
        >
          <GeezNumeral
            value={item.numeral}
            className="block text-2xl font-bold text-green"
          />
          <h3 className="font-display text-[22px] leading-[1.25] font-semibold text-ink">
            {item.title}
          </h3>
          <p className="text-sm sm:text-base text-text-body leading-relaxed">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
}
