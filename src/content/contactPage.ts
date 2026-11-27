import { siteConfig } from '@/content/site';

export const contactPageContent = {
  seo: {
    title: 'Contact | Geez Tour',
    description:
      'Reach the Geez Tour team in Addis Ababa by inquiry form, email, telephone, or WhatsApp. Personal replies within 24 hours.',
  },
  breadcrumb: {
    home: 'Home',
    current: 'Contact',
  },
  eyebrow: 'Contact',
  heading: 'Speak with our team in Addis Ababa',
  intro:
    'Whether you’re ready to shape a full itinerary or simply have a question about seasons, domestic flights, or routes, write to us directly.',
  blocks: [
    {
      id: 'office',
      label: 'Addis Ababa office',
      value: siteConfig.contact.address,
      detail: 'Visits by appointment — private journey briefings in person.',
      kind: 'text' as const,
    },
    {
      id: 'email',
      label: 'Email',
      value: siteConfig.contact.email,
      detail: 'For detailed itineraries, academic proposals, and custom routes.',
      kind: 'email' as const,
    },
    {
      id: 'phone',
      label: 'Telephone',
      value: siteConfig.contact.phone,
      detail: 'Addis Ababa desk · East Africa Time (EAT, UTC+3).',
      kind: 'phone' as const,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: siteConfig.contact.whatsapp,
      detail: 'Quick questions on routes, dates, and Addis Ababa layovers.',
      kind: 'whatsapp' as const,
    },
  ],
  actions: {
    planLabel: 'Plan Your Journey',
    planHref: '/plan-your-journey',
    whatsappLabel: 'Chat on WhatsApp',
    whatsappPrefillMessage: 'Hello Geez Tour, I would like to plan a journey.',
  },
  closingNote:
    'Every message goes straight to our planners in Addis Ababa. We reply personally within 24 hours.',
} as const;
