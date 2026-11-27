import type { FooterColumn, NavLink } from '@/types';

export const mainNavLinks: NavLink[] = [
  { label: 'Destinations', href: '/destinations' },
  { label: 'Tours', href: '/tours' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Academic', href: '/academic' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
];

export const headerCta: NavLink = {
  label: 'Plan Your Journey',
  href: '/plan-your-journey',
};

export const footerColumns: FooterColumn[] = [
  {
    heading: 'Explore',
    links: [
      { label: 'Destinations', href: '/destinations' },
      { label: 'Tours', href: '/tours' },
      { label: 'Experiences', href: '/experiences' },
      { label: 'Academic', href: '/academic' },
      { label: 'Layover Guide', href: '/layover' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Journal', href: '/journal' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms', href: '/terms' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Responsible Travel', href: '/responsible-travel' },
    ],
  },
];
