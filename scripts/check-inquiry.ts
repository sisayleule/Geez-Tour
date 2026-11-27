import {
  buildCompanyNotificationEmail,
  buildTravellerConfirmationEmail,
} from '../src/lib/email';
import {
  inquirySchema,
  type InquiryFormValues,
} from '../src/lib/inquiry-schema';

const errors: string[] = [];

function assert(condition: boolean, message: string): void {
  if (!condition) {
    errors.push(message);
  }
}

function makeValidPayload(
  overrides: Partial<InquiryFormValues> = {}
): InquiryFormValues {
  return {
    name: 'Selamawit Bekele',
    email: 'selamawit@example.com',
    phone: '+251 91 000 0000',
    country: 'Ethiopia',
    preferredDates: 'October 2026',
    travellers: 4,
    interest: 'historic-culture',
    style: 'private-comfort',
    budget: 'upper-comfort',
    experienceSlugs: ['coffee-ceremony', 'timkat-and-meskel'],
    tourSlug: 'the-historic-route',
    destinationSlug: 'lalibela',
    inquiryType: 'academic',
    extraDetails: 'Department of History seminar, 4 faculty members.',
    message:
      'We would like a private ten-day route focusing on Lalibela, Gondar, and Axum with time for coffee ceremonies.',
    consent: true,
    company_website: '',
    startedAt: Date.now() - 10_000,
    sourceUrl: '/plan-your-journey?tour=the-historic-route',
    ...overrides,
  };
}

// 1. Valid payload passes
const validResult = inquirySchema.safeParse(makeValidPayload());
assert(validResult.success, 'Valid payload must pass inquirySchema');

// 2. Invalid cases fail
const emptyName = inquirySchema.safeParse(makeValidPayload({ name: '' }));
assert(!emptyName.success, 'Empty name must fail validation');

const badEmail = inquirySchema.safeParse(
  makeValidPayload({ email: 'not-an-email' })
);
assert(!badEmail.success, 'Invalid email must fail validation');

const zeroTravellers = inquirySchema.safeParse(
  makeValidPayload({ travellers: 0 })
);
assert(!zeroTravellers.success, 'travellers=0 must fail validation');

const tooManyTravellers = inquirySchema.safeParse(
  makeValidPayload({ travellers: 51 })
);
assert(!tooManyTravellers.success, 'travellers=51 must fail validation');

const longMessage = inquirySchema.safeParse(
  makeValidPayload({ message: 'a'.repeat(2001) })
);
assert(!longMessage.success, 'Message > 2000 chars must fail validation');

const missingConsent = inquirySchema.safeParse(
  makeValidPayload({ consent: false })
);
assert(!missingConsent.success, 'consent=false must fail validation');

const unknownInterest = inquirySchema.safeParse({
  ...makeValidPayload(),
  interest: 'unknown-interest',
});
assert(!unknownInterest.success, 'Unknown interest must fail validation');

// 3. Invalid tourSlug / destinationSlug / inquiryType are dropped to undefined
const unknownRefs = inquirySchema.safeParse(
  makeValidPayload({
    tourSlug: 'foo-nonexistent',
    destinationSlug: 'bar-nonexistent',
    inquiryType: 'weird-type',
  })
);
assert(
  unknownRefs.success,
  'Unknown tourSlug/destinationSlug/inquiryType should not fail validation'
);
if (unknownRefs.success) {
  assert(
    unknownRefs.data.tourSlug === undefined,
    `Expected invalid tourSlug to become undefined, got ${String(unknownRefs.data.tourSlug)}`
  );
  assert(
    unknownRefs.data.destinationSlug === undefined,
    `Expected invalid destinationSlug to become undefined, got ${String(unknownRefs.data.destinationSlug)}`
  );
  assert(
    unknownRefs.data.inquiryType === undefined,
    `Expected invalid inquiryType to become undefined, got ${String(unknownRefs.data.inquiryType)}`
  );
}

// 4. Email HTML escaping & CR/LF header sanitization
const xssPayload = inquirySchema.safeParse(
  makeValidPayload({
    name: 'Ada <script>alert(1)</script>\r\nBcc: attacker@evil.test',
    phone: '<script>phone()</script>',
    country: '<script>country()</script>',
    preferredDates: '<script>dates()</script>',
    extraDetails: '<script>extra()</script>',
    message: 'Hello <script>alert("xss")</script> & goodbye "friend" \'ok\'',
    sourceUrl: '/plan-your-journey?q=<script>src()</script>',
  })
);
assert(xssPayload.success, 'Payload with escaped-ready characters should parse');

if (xssPayload.success) {
  const companyEmail = buildCompanyNotificationEmail(xssPayload.data);
  const travellerEmail = buildTravellerConfirmationEmail(xssPayload.data);

  for (const [label, message] of [
    ['companyEmail', companyEmail],
    ['travellerEmail', travellerEmail],
  ] as const) {
    assert(
      !message.html.toLowerCase().includes('<script>'),
      `${label}.html must not contain unescaped <script> tags`
    );
    assert(
      !/[\r\n]/.test(message.subject),
      `${label}.subject must not contain CR or LF characters`
    );
    if (message.replyTo) {
      assert(
        !/[\r\n]/.test(message.replyTo),
        `${label}.replyTo must not contain CR or LF characters`
      );
    }
  }

  assert(
    companyEmail.html.includes('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'),
    'companyEmail.html must HTML-escape <script> and quotes in user message'
  );
  assert(
    travellerEmail.html.includes('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'),
    'travellerEmail.html must HTML-escape <script> and quotes in user message'
  );
}

if (errors.length > 0) {
  console.error('\nGeez Tour Inquiry Check FAILED:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  console.error('');
  process.exit(1);
}

console.log('\nGeez Tour Inquiry Check — PASSED');
console.log('----------------------------------------');
console.log('Schema validation, slug dropping, HTML escaping, and CR/LF header sanitization verified.');
console.log('----------------------------------------\n');
