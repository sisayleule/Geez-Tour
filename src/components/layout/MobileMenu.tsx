'use client';

import { X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, type MouseEvent, type RefObject } from 'react';
import { Button } from '@/components/ui/Button';
import { siteConfig, uiLabels } from '@/content/site';
import type { NavLink } from '@/types';

export interface MobileMenuProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
  cta: NavLink;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({
  id,
  isOpen,
  onClose,
  links,
  cta,
  triggerRef,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const headerBarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const footerBarRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) {
        return;
      }

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === first ||
          !panelRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !panelRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    const handlePointerDown = (event: globalThis.MouseEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose, triggerRef]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as Node;
    const clickedInsideInteractiveZone =
      headerBarRef.current?.contains(target) ||
      navRef.current?.contains(target) ||
      footerBarRef.current?.contains(target);

    if (!clickedInsideInteractiveZone) {
      onClose();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label={uiLabels.mobileNavAria}
            data-surface="dark"
            onClick={handleBackdropClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 lg:hidden bg-ink/98 text-parchment flex flex-col justify-between overflow-y-auto"
          >
            <div className="container-geez flex flex-col min-h-full py-5">
              <div
                ref={headerBarRef}
                className="flex items-center justify-between h-12 border-b border-parchment/15 pb-4"
              >
                <Link
                  href="/"
                  onClick={onClose}
                  className="inline-flex items-center whitespace-nowrap shrink-0 py-2"
                  aria-label={uiLabels.homeAriaLabel}
                >
                  <Image
                    src="/images/logo-transparent.png"
                    alt={siteConfig.name}
                    width={48}
                    height={48}
                    className="h-10 w-auto brightness-0 invert"
                  />
                  <span className="sr-only"> home</span>
                </Link>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={uiLabels.closeMenu}
                  className="inline-flex items-center justify-center h-11 w-11 rounded-[2px] border border-parchment/25 text-parchment hover:border-gold-light hover:text-gold-light transition-colors cursor-pointer"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav
                ref={navRef}
                aria-label={uiLabels.mobileNavAria}
                className="flex flex-col gap-5 py-10 my-auto w-fit"
              >
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="font-display text-3xl sm:text-4xl font-normal text-parchment hover:text-gold-light transition-colors py-1 w-fit"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div
                ref={footerBarRef}
                className="pt-6 pb-8 border-t border-parchment/15 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <Button
                  href={cta.href}
                  variant="primary"
                  size="lg"
                  onClick={onClose}
                  className="w-full sm:w-auto"
                >
                  {cta.label}
                </Button>
                <p className="text-sm text-parchment/80">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
