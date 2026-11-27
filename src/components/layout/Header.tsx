'use client';

import { Menu } from 'lucide-react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { headerCta, mainNavLinks } from '@/content/navigation';
import { siteConfig, uiLabels } from '@/content/site';
import { HEADER_SCROLL_THRESHOLD } from '@/lib/constants';
import { cn } from '@/lib/utils';

const MobileMenu = dynamic(
  () => import('@/components/layout/MobileMenu').then((mod) => mod.MobileMenu),
  { ssr: false }
);

export type HeaderVariant = 'overlay' | 'solid';

export interface HeaderProps {
  variant?: HeaderVariant;
}

const MOBILE_MENU_ID = 'mobile-navigation-drawer';

export function Header({ variant = 'solid' }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hasOpenedMobile, setHasOpenedMobile] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > HEADER_SCROLL_THRESHOLD);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const openMenu = useCallback(() => {
    setHasOpenedMobile(true);
    setMobileOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const isOverlayActive = variant === 'overlay' && !isScrolled;

  return (
    <>
      <header
        data-surface={isOverlayActive ? 'dark' : 'light'}
        className={cn(
          'top-0 inset-x-0 z-40 transition-colors duration-200',
          variant === 'overlay' ? 'fixed' : 'sticky',
          isOverlayActive
            ? 'bg-transparent text-parchment border-b border-transparent'
            : 'bg-parchment/95 backdrop-blur-sm text-ink border-b border-parchment-deep'
        )}
      >
        <Container>
          <div className="flex items-center justify-between gap-8 h-[72px]">
            <Link
              href="/"
              className="inline-flex items-center whitespace-nowrap shrink-0 py-2"
              aria-label={uiLabels.homeAriaLabel}
            >
              <Image
                src="/images/logo-transparent.png"
                alt={siteConfig.name}
                width={48}
                height={48}
                className="h-12 w-auto"
                priority
              />
              <span className="sr-only"> home</span>
            </Link>

            <nav
              aria-label={uiLabels.primaryNavAria}
              className="hidden lg:flex items-center gap-6"
            >
              {mainNavLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'text-sm font-medium whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150',
                      isOverlayActive
                        ? 'text-parchment/90 hover:text-gold-light hover:underline'
                        : 'text-ink/85 hover:text-green hover:underline',
                      isActive && 'underline'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <Button
                href={headerCta.href}
                variant="primary"
                size="md"
                className="hidden lg:inline-flex"
              >
                {headerCta.label}
              </Button>

              <button
                ref={triggerRef}
                type="button"
                onClick={openMenu}
                aria-expanded={mobileOpen}
                aria-controls={MOBILE_MENU_ID}
                aria-label={uiLabels.openMenu}
                className={cn(
                  'lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-[2px] border transition-colors cursor-pointer',
                  isOverlayActive
                    ? 'border-parchment/35 text-parchment hover:border-gold-light hover:text-gold-light'
                    : 'border-parchment-deep text-ink hover:border-green hover:text-green'
                )}
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {hasOpenedMobile && (
        <MobileMenu
          id={MOBILE_MENU_ID}
          isOpen={mobileOpen}
          onClose={closeMenu}
          links={mainNavLinks}
          cta={headerCta}
          triggerRef={triggerRef}
        />
      )}
    </>
  );
}
