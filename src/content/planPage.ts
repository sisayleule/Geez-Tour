import type {
  InquiryBudget,
  InquiryInterest,
  InquiryStyle,
} from '@/lib/inquiry-schema';

export interface LabeledOption<T extends string> {
  readonly value: T;
  readonly label: string;
}

export const planPageContent = {
  seo: {
    title: 'Plan Your Journey | Geez Tour',
    description:
      'Share your dates, interests, and preferred pace. A member of the Geez Tour team in Addis Ababa replies personally within 24 hours.',
  },
  breadcrumb: {
    home: 'Home',
    current: 'Plan your journey',
  },
  eyebrow: 'Plan your journey',
  heading: 'Tell us how you want to travel',
  intro:
    'Every itinerary starts as a conversation. Share the dates, places, or pace you have in mind, and someone on our team in Addis Ababa will reply personally within 24 hours.',
  prefillLabels: {
    tour: 'Journey selected',
    destination: 'Destination of interest',
    experience: 'Experience included',
    academic: 'Academic and study travel',
    layover: 'Addis Ababa layover tour',
    clearHref: '/plan-your-journey',
    clearLabel: 'Start with a blank inquiry',
  },
  noscriptNotice:
    'JavaScript appears to be turned off in your browser. You can still submit this form directly, or reach our Addis Ababa desk via the Contact page.',
  noscriptContactHref: '/contact',
  noscriptContactLabel: 'Open Contact page',
  form: {
    requiredLegend: 'Fields marked (required) must be completed before sending.',
    errorSummaryHeading: 'Please check the highlighted fields below',
    submitLabel: 'Send inquiry',
    submittingLabel: 'Sending inquiry…',
    submitErrorFallback:
      'Something went wrong while sending your inquiry. Please try again in a moment, or reach us on the Contact page.',
    fields: {
      name: {
        label: 'Full name',
        requiredTag: '(required)',
        placeholder: 'Your full name',
      },
      email: {
        label: 'Email address',
        requiredTag: '(required)',
        placeholder: 'you@example.com',
      },
      phone: {
        label: 'Phone or WhatsApp',
        optionalTag: '(optional)',
        placeholder: '+251 … or +1 …',
      },
      country: {
        label: 'Country of residence',
        optionalTag: '(optional)',
        placeholder: 'Where you are travelling from',
      },
      preferredDates: {
        label: 'Preferred dates or month',
        optionalTag: '(optional)',
        placeholder: 'e.g. October 2026 or flexible',
      },
      travellers: {
        label: 'Number of travellers',
        requiredTag: '(required)',
        helper: 'Between 1 and 50 travellers.',
      },
      interest: {
        legend: 'Main focus of your journey',
        requiredTag: '(required)',
      },
      style: {
        legend: 'Accommodation and travel style',
        optionalTag: '(optional)',
      },
      budget: {
        label: 'Approximate style & budget level',
        optionalTag: '(optional)',
        emptyOption: 'Prefer not to say / open to guidance',
      },
      experienceSlugs: {
        legend: 'Experiences to weave in',
        optionalTag: '(optional)',
      },
      academicDetails: {
        label: 'Institution, discipline, and group profile',
        optionalTag: '(optional)',
        placeholder:
          'University or organisation, field of study, student/faculty numbers, and target term',
      },
      layoverDetails: {
        label: 'Flight arrival, departure, and layover window',
        optionalTag: '(optional)',
        placeholder:
          'Airline or arrival and departure times at Addis Ababa Bole (ADD)',
      },
      message: {
        label: 'Tell us more about your plans',
        requiredTag: '(required)',
        placeholder:
          'Places you hope to see, walking pace, accessibility needs, or questions for our team…',
        maxChars: 2000,
      },
      consent: {
        label:
          'I agree that Geez Tour may use these details to reply to my inquiry by email or WhatsApp, in line with our Privacy Policy.',
        requiredTag: '(required)',
        privacyLabel: 'Read our Privacy Policy',
        privacyHref: '/privacy',
      },
    },
    interestOptions: [
      { value: 'historic-culture', label: 'Historic North & Culture' },
      { value: 'trekking-highlands', label: 'Simien & Bale Highlands Trekking' },
      { value: 'omo-south', label: 'Southern Nations & Omo Valley' },
      { value: 'danakil-expedition', label: 'Danakil Depression & Rift Valley' },
      { value: 'academic-study', label: 'Academic & Field Study' },
      { value: 'addis-layover', label: 'Addis Ababa & Layover' },
      { value: 'custom-mix', label: 'Custom Mix Across Regions' },
    ] as readonly LabeledOption<InquiryInterest>[],
    styleOptions: [
      {
        value: 'private-comfort',
        label: 'Private comfort — handpicked lodges and boutique stays',
      },
      {
        value: 'adventure-expedition',
        label: 'Expedition & camping — tented camps and remote routes',
      },
      {
        value: 'luxury-heritage',
        label: 'Finest lodges & private domestic logistics',
      },
      {
        value: 'academic-practical',
        label: 'Practical study & seminar group logistics',
      },
    ] as readonly LabeledOption<InquiryStyle>[],
    budgetOptions: [
      {
        value: 'discuss-together',
        label: 'We’ll shape it together based on your route',
      },
      {
        value: 'standard-private',
        label: 'Private standard lodges and guesthouses',
      },
      {
        value: 'upper-comfort',
        label: 'Upper comfort lodges and domestic flights',
      },
      {
        value: 'bespoke-top',
        label: 'Top lodges and fully bespoke logistics',
      },
    ] as readonly LabeledOption<InquiryBudget>[],
  },
  sidebar: {
    heading: 'Prefer to chat?',
    text: 'If you’d rather talk through rough dates first, message our team on WhatsApp or visit our Contact page. There’s no automated queue — the person who replies works right here in Addis Ababa.',
    whatsappLabel: 'Chat on WhatsApp',
    whatsappPrefillMessage: 'Hello Geez Tour, I would like to plan a journey.',
    whatsappFallbackNote:
      'Direct WhatsApp chat will open once our Addis Ababa line is published; in the meantime, send this form or write to us via Contact.',
    contactLabel: 'View all contact details',
    contactHref: '/contact',
    responsePromise: 'Personal reply within 24 hours.',
    directEmailLabel: 'Email',
    directPhoneLabel: 'Telephone',
  },
  success: {
    eyebrow: 'Inquiry received',
    heading: 'Thank you — we’ve received your note',
    body: 'We’ve sent a confirmation copy to your email address. A planner in our Addis Ababa office will read your route notes and reply personally within 24 hours.',
    devNotice:
      'Local preview mode: no external email service key is configured here, so this inquiry was logged to the server terminal instead of sending live emails.',
    summaryHeading: 'Summary of your inquiry',
    summaryLabels: {
      name: 'Name',
      email: 'Email',
      travellers: 'Travellers',
      dates: 'Preferred dates',
      interest: 'Main focus',
      journey: 'Selected journey',
      destination: 'Destination focus',
      experiences: 'Experiences',
    },
    sendAnotherLabel: 'Send another inquiry',
    browseToursLabel: 'Explore our journeys',
    browseToursHref: '/tours',
  },
} as const;
