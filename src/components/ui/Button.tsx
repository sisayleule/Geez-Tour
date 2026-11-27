import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonSize = 'md' | 'lg';
export type ButtonTone = 'light' | 'dark';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: ButtonTone;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
    prefetch?: boolean | null;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3.5 text-base',
};

function getVariantClasses(
  variant: ButtonVariant,
  tone: ButtonTone
): string {
  switch (variant) {
    case 'primary':
      return 'bg-gold text-ink hover:bg-gold-light border border-gold hover:border-gold-light font-semibold';
    case 'outline':
      return tone === 'light'
        ? 'bg-transparent text-ink border border-ink/40 hover:border-ink hover:bg-ink/5 font-medium'
        : 'bg-transparent text-parchment border border-parchment/60 hover:border-parchment hover:bg-parchment/10 font-medium';
    case 'ghost':
      return tone === 'light'
        ? 'bg-transparent text-ink hover:text-green px-0 font-semibold'
        : 'bg-transparent text-parchment hover:text-gold-light px-0 font-semibold';
  }
}

export function Button({
  variant = 'primary',
  size = 'md',
  tone = 'light',
  href,
  children,
  className,
  ...rest
}: ButtonProps) {
  const classes = cn(
    'group inline-flex max-w-full items-center justify-center gap-2 rounded-[2px] text-center whitespace-normal sm:whitespace-nowrap transition-colors duration-150 cursor-pointer',
    sizeClasses[size],
    getVariantClasses(variant, tone),
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {variant === 'ghost' && (
        <ArrowRight
          size={size === 'lg' ? 18 : 16}
          aria-hidden="true"
          className="shrink-0 transition-transform duration-150 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (typeof href === 'string') {
    const linkProps = rest as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      keyof BaseButtonProps | 'href'
    > & { prefetch?: boolean | null };
    return (
      <Link href={href} className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof BaseButtonProps
  >;

  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
