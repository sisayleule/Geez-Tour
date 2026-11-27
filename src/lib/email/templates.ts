import { experiences } from '@/content/experiences';
import { planPageContent } from '@/content/planPage';
import { siteConfig } from '@/content/site';
import { getDestinationBySlug, getTourBySlug } from '@/lib/content-helpers';
import type { ValidatedInquiry } from '@/lib/inquiry-schema';

export interface EmailMessage {
  readonly subject: string;
  readonly replyTo?: string;
  readonly html: string;
  readonly text: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function getInterestLabel(value: ValidatedInquiry['interest']): string {
  const match = planPageContent.form.interestOptions.find(
    (option) => option.value === value
  );
  return match ? match.label : value;
}

function getStyleLabel(value: ValidatedInquiry['style']): string {
  if (!value) {
    return 'Not specified';
  }
  const match = planPageContent.form.styleOptions.find(
    (option) => option.value === value
  );
  return match ? match.label : value;
}

function getBudgetLabel(value: ValidatedInquiry['budget']): string {
  if (!value) {
    return 'Not specified';
  }
  const match = planPageContent.form.budgetOptions.find(
    (option) => option.value === value
  );
  return match ? match.label : value;
}

function getExperienceTitles(
  slugs: ValidatedInquiry['experienceSlugs']
): readonly string[] {
  if (!slugs || slugs.length === 0) {
    return [];
  }
  return slugs.map((slug) => {
    const match = experiences.find((exp) => exp.slug === slug);
    return match ? match.title : slug;
  });
}

function resolveJourneyContext(inquiry: ValidatedInquiry): {
  tourTitle?: string;
  destinationName?: string;
  inquiryTypeLabel?: string;
  subjectTopic: string;
} {
  const tour = inquiry.tourSlug ? getTourBySlug(inquiry.tourSlug) : undefined;
  const destination = inquiry.destinationSlug
    ? getDestinationBySlug(inquiry.destinationSlug)
    : undefined;
  const inquiryTypeLabel =
    inquiry.inquiryType === 'academic'
      ? 'Academic & study group'
      : inquiry.inquiryType === 'layover'
        ? 'Addis Ababa layover tour'
        : undefined;

  const subjectTopic =
    tour?.title ??
    destination?.name ??
    inquiryTypeLabel ??
    'Custom journey';

  return {
    tourTitle: tour?.title,
    destinationName: destination?.name,
    inquiryTypeLabel,
    subjectTopic,
  };
}

export function buildCompanyNotificationEmail(
  inquiry: ValidatedInquiry
): EmailMessage {
  const ctx = resolveJourneyContext(inquiry);
  const safeSubjectName = sanitizeHeader(inquiry.name);
  const safeSubjectTopic = sanitizeHeader(ctx.subjectTopic);
  const subject = sanitizeHeader(
    `New inquiry: ${safeSubjectName} · ${safeSubjectTopic}`
  );
  const replyTo = sanitizeHeader(inquiry.email);

  const experienceTitles = getExperienceTitles(inquiry.experienceSlugs);
  const rows: Array<{ label: string; value: string; multiline?: boolean }> = [
    { label: 'Name', value: inquiry.name },
    { label: 'Email', value: inquiry.email },
    { label: 'Phone / WhatsApp', value: inquiry.phone || 'Not provided' },
    { label: 'Country', value: inquiry.country || 'Not provided' },
    {
      label: 'Preferred dates',
      value: inquiry.preferredDates || 'Flexible / not specified',
    },
    { label: 'Travellers', value: String(inquiry.travellers) },
    { label: 'Main focus', value: getInterestLabel(inquiry.interest) },
    { label: 'Travel style', value: getStyleLabel(inquiry.style) },
    { label: 'Budget preference', value: getBudgetLabel(inquiry.budget) },
    {
      label: 'Selected journey',
      value: ctx.tourTitle ?? 'None',
    },
    {
      label: 'Selected destination',
      value: ctx.destinationName ?? 'None',
    },
    {
      label: 'Experiences',
      value:
        experienceTitles.length > 0 ? experienceTitles.join(', ') : 'None',
    },
    {
      label: 'Inquiry type',
      value: ctx.inquiryTypeLabel ?? 'Standard private journey',
    },
    ...(inquiry.extraDetails
      ? [
          {
            label:
              inquiry.inquiryType === 'layover'
                ? 'Flight & layover window'
                : 'Academic / group details',
            value: inquiry.extraDetails,
            multiline: true,
          },
        ]
      : []),
    {
      label: 'Message',
      value: inquiry.message,
      multiline: true,
    },
    {
      label: 'Consent confirmed',
      value: inquiry.consent ? 'Yes' : 'No',
    },
    {
      label: 'Source page',
      value: inquiry.sourceUrl || '/plan-your-journey',
    },
  ];

  const htmlRows = rows
    .map((row) => {
      const escapedLabel = escapeHtml(row.label);
      const escapedValue = escapeHtml(row.value);
      const formattedValue = row.multiline
        ? `<div style="white-space:pre-wrap;line-height:1.55;">${escapedValue}</div>`
        : escapedValue;
      return `<tr>
        <th align="left" valign="top" style="padding:10px 14px;border-bottom:1px solid #E4DAC5;color:#4A463D;font-size:13px;font-weight:600;width:190px;background-color:#FAF6ED;">${escapedLabel}</th>
        <td valign="top" style="padding:10px 14px;border-bottom:1px solid #E4DAC5;color:#1C1B19;font-size:14px;">${formattedValue}</td>
      </tr>`;
    })
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F6F0E4;font-family:Georgia,serif;color:#1C1B19;">
    <div style="max-width:680px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E4DAC5;padding:28px;">
      <p style="margin:0 0 8px;font-family:system-ui,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#1F4D3A;font-weight:600;">
        Geez Tour · New Journey Inquiry
      </p>
      <h1 style="margin:0 0 20px;font-size:24px;line-height:1.25;color:#1C1B19;">
        ${escapeHtml(inquiry.name)} &mdash; ${escapeHtml(ctx.subjectTopic)}
      </h1>
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:collapse;border-top:1px solid #E4DAC5;font-family:system-ui,sans-serif;">
        ${htmlRows}
      </table>
    </div>
  </body>
</html>`;

  const text = [
    'GEEZ TOUR — NEW JOURNEY INQUIRY',
    '========================================',
    ...rows.map((row) => `${row.label}: ${row.value}`),
  ].join('\n');

  return {
    subject,
    replyTo,
    html,
    text,
  };
}

export function buildTravellerConfirmationEmail(
  inquiry: ValidatedInquiry
): EmailMessage {
  const ctx = resolveJourneyContext(inquiry);
  const subject = sanitizeHeader(
    'We received your journey inquiry | Geez Tour'
  );
  const experienceTitles = getExperienceTitles(inquiry.experienceSlugs);

  const summaryRows = [
    { label: 'Main focus', value: getInterestLabel(inquiry.interest) },
    ...(ctx.tourTitle
      ? [{ label: 'Selected journey', value: ctx.tourTitle }]
      : []),
    ...(ctx.destinationName
      ? [{ label: 'Destination focus', value: ctx.destinationName }]
      : []),
    ...(experienceTitles.length > 0
      ? [{ label: 'Experiences', value: experienceTitles.join(', ') }]
      : []),
    {
      label: 'Preferred dates',
      value: inquiry.preferredDates || 'Flexible / to be discussed',
    },
    { label: 'Travellers', value: String(inquiry.travellers) },
    { label: 'Your notes', value: inquiry.message, multiline: true },
  ];

  const summaryHtmlRows = summaryRows
    .map((row) => {
      const escapedLabel = escapeHtml(row.label);
      const escapedValue = escapeHtml(row.value);
      const cellContent = row.multiline
        ? `<div style="white-space:pre-wrap;line-height:1.55;">${escapedValue}</div>`
        : escapedValue;
      return `<tr>
        <th align="left" valign="top" style="padding:8px 12px;border-bottom:1px solid #E4DAC5;color:#4A463D;font-size:13px;font-weight:600;width:160px;">${escapedLabel}</th>
        <td valign="top" style="padding:8px 12px;border-bottom:1px solid #E4DAC5;color:#1C1B19;font-size:14px;">${cellContent}</td>
      </tr>`;
    })
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F6F0E4;font-family:Georgia,serif;color:#1C1B19;">
    <div style="max-width:640px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E4DAC5;padding:32px;">
      <p style="margin:0 0 8px;font-family:system-ui,sans-serif;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#1F4D3A;font-weight:600;">
        Geez Tour · Addis Ababa
      </p>
      <h1 style="margin:0 0 16px;font-size:26px;line-height:1.2;color:#1C1B19;">
        Thank you, ${escapeHtml(inquiry.name)}
      </h1>
      <p style="margin:0 0 16px;font-family:system-ui,sans-serif;font-size:15px;line-height:1.65;color:#3E3A32;">
        We have received your inquiry and shared it with our journey planners in Addis Ababa. One of our team members will read your notes carefully and reply personally within 24 hours.
      </p>

      <h2 style="margin:24px 0 10px;font-size:18px;color:#1C1B19;">
        Summary of what you sent
      </h2>
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:collapse;border-top:1px solid #E4DAC5;font-family:system-ui,sans-serif;background-color:#FAF6ED;">
        ${summaryHtmlRows}
      </table>

      <div style="margin-top:28px;padding-top:20px;border-top:1px solid #E4DAC5;font-family:system-ui,sans-serif;font-size:13px;line-height:1.6;color:#4A463D;">
        <p style="margin:0 0 6px;font-weight:600;color:#1C1B19;">${escapeHtml(siteConfig.name)} (${escapeHtml(siteConfig.geezName)})</p>
        <p style="margin:0;">${escapeHtml(siteConfig.contact.address)}</p>
        <p style="margin:0;">Email: ${escapeHtml(siteConfig.contact.email)} · Phone: ${escapeHtml(siteConfig.contact.phone)}</p>
        <p style="margin:0;">WhatsApp: ${escapeHtml(siteConfig.contact.whatsapp)}</p>
      </div>
    </div>
  </body>
</html>`;

  const text = [
    `Thank you, ${inquiry.name}.`,
    '',
    'We have received your inquiry and shared it with our journey planners in Addis Ababa. One of our team members will reply personally within 24 hours.',
    '',
    'Summary of what you sent:',
    ...summaryRows.map((row) => `- ${row.label}: ${row.value}`),
    '',
    `${siteConfig.name} (${siteConfig.geezName})`,
    siteConfig.contact.address,
    `Email: ${siteConfig.contact.email} | Phone: ${siteConfig.contact.phone}`,
    `WhatsApp: ${siteConfig.contact.whatsapp}`,
  ].join('\n');

  return {
    subject,
    html,
    text,
  };
}
