import type { FaqItem } from '@/types';

export const faq: readonly FaqItem[] = [
  {
    question: 'When is the best time to visit Ethiopia?',
    answer:
      'October to March is dry and sunny across most of the country. June to September is the main rainy season: the highlands turn green and are quieter, though some roads and trails are harder. Danakil is best from November to February.',
  },
  {
    question: 'Do I need a visa?',
    answer:
      'Most visitors need one. Ethiopia offers an e-visa for many nationalities. Check current rules for your passport before booking.',
  },
  {
    question: 'Is Ethiopia safe?',
    answer:
      'Most tourist routes are calm, but conditions change by region. We monitor advisories and local reports daily, adjust routes when needed, and brief every guest. Check your government’s advice too.',
  },
  {
    question: 'How does booking work?',
    answer:
      'Send an inquiry, receive a designed itinerary and one quote, confirm with a deposit of [DEPOSIT %], and pay the balance before departure.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: '[DEFINE YOUR CANCELLATION POLICY]',
  },
  {
    question: 'Do you offer group tours?',
    answer: 'Mostly private. Small-group departures are listed on request.',
  },
  {
    question: 'What should I pack?',
    answer:
      'Layers, a warm jacket for highlands, sturdy walking shoes, sun protection, a head torch, modest clothing for churches and mosques, and a refillable bottle.',
  },
  {
    question: 'Will I get sick at altitude?',
    answer:
      'Addis Ababa sits at about 2,350 m, and many highlights are higher. We pace itineraries gently. Talk to your doctor if you have heart or lung conditions.',
  },
  {
    question: 'How much should I tip?',
    answer:
      'We give guidelines in your pre-trip briefing. Tips are never obligatory.',
  },
  {
    question: 'Can you plan for families, solo travellers or students?',
    answer: 'Yes. That is the point.',
  },
] as const;
