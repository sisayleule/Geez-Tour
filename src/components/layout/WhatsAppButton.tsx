'use client';

import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { planPageContent } from '@/content/planPage';
import { siteConfig } from '@/content/site';
import { getWhatsAppHref } from '@/lib/utils';

const HIDDEN_ROUTES = new Set(['/plan-your-journey', '/contact']);

export function WhatsAppButton() {
  const pathname = usePathname();
  const rawNumber = siteConfig.contact.whatsapp;

  if (!rawNumber || rawNumber.includes('[') || rawNumber.includes(']')) {
    return null;
  }

  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) {
    return null;
  }

  if (HIDDEN_ROUTES.has(pathname)) {
    return null;
  }

  const href = getWhatsAppHref(planPageContent.sidebar.whatsappPrefillMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-whatsapp-fab="true"
      className="fixed right-5 md:right-6 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-green text-surface border border-parchment/25 shadow-lg hover:bg-ink transition-colors duration-150"
    >
      <MessageCircle size={26} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
