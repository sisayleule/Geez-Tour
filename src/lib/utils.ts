import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { siteConfig } from '@/content/site';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function getWhatsAppHref(
  message?: string,
  number: string = siteConfig.contact.whatsapp
): string {
  if (number.includes('[') || number.includes(']')) {
    return '/plan-your-journey';
  }
  const digits = number.replace(/\D/g, '');
  if (!digits) {
    return '/plan-your-journey';
  }
  if (message && message.trim().length > 0) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(message.trim())}`;
  }
  return `https://wa.me/${digits}`;
}
