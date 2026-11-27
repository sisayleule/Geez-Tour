import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import {
  buildCompanyNotificationEmail,
  buildTravellerConfirmationEmail,
} from '@/lib/email';
import {
  inquirySchema,
  normalizeRawInquiryInput,
} from '@/lib/inquiry-schema';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 20 * 1024;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_DWELL_MS = 2000;

const ipRequestLog = new Map<string, number[]>();

function withNoIndex(response: NextResponse): NextResponse {
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) {
      return first;
    }
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) {
    return realIp;
  }
  return 'local-unknown';
}

function isRateLimited(ip: string, now: number): {
  limited: boolean;
  retryAfterSeconds: number;
} {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  for (const [key, timestamps] of ipRequestLog.entries()) {
    const fresh = timestamps.filter((ts) => ts > windowStart);
    if (fresh.length === 0) {
      ipRequestLog.delete(key);
    } else if (fresh.length !== timestamps.length) {
      ipRequestLog.set(key, fresh);
    }
  }

  const recent = ipRequestLog.get(ip) ?? [];
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    return { limited: true, retryAfterSeconds };
  }

  ipRequestLog.set(ip, [...recent, now]);
  return { limited: false, retryAfterSeconds: 0 };
}

function parseUrlEncodedBody(rawText: string): Record<string, unknown> {
  const params = new URLSearchParams(rawText);
  const record: Record<string, unknown> = {};

  for (const key of new Set(params.keys())) {
    const values = params.getAll(key);
    if (key === 'experienceSlugs') {
      record[key] = values.filter(Boolean);
    } else {
      record[key] = values[0] ?? '';
    }
  }

  return record;
}

function methodNotAllowedResponse() {
  return withNoIndex(
    NextResponse.json(
      { ok: false, error: 'Method not allowed.' },
      { status: 405, headers: { Allow: 'POST' } }
    )
  );
}

export function GET() {
  return methodNotAllowedResponse();
}

export function PUT() {
  return methodNotAllowedResponse();
}

export function PATCH() {
  return methodNotAllowedResponse();
}

export function DELETE() {
  return methodNotAllowedResponse();
}

export async function POST(req: NextRequest) {
  const contentLengthHeader = req.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
      return withNoIndex(
        NextResponse.json(
          { ok: false, error: 'Inquiry payload is too large.' },
          { status: 413 }
        )
      );
    }
  }

  let rawText = '';
  try {
    rawText = await req.text();
  } catch {
    return withNoIndex(
      NextResponse.json(
        { ok: false, error: 'Could not read request body.' },
        { status: 400 }
      )
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return withNoIndex(
      NextResponse.json(
        { ok: false, error: 'Inquiry payload is too large.' },
        { status: 413 }
      )
    );
  }

  const contentType = (req.headers.get('content-type') ?? '').toLowerCase();
  const isFormSubmission =
    contentType.includes('application/x-www-form-urlencoded') ||
    contentType.includes('multipart/form-data');

  let parsedRaw: unknown;
  try {
    if (contentType.includes('application/x-www-form-urlencoded')) {
      parsedRaw = parseUrlEncodedBody(rawText);
    } else {
      parsedRaw = rawText ? JSON.parse(rawText) : {};
    }
  } catch {
    return withNoIndex(
      NextResponse.json(
        { ok: false, error: 'Request body must be valid JSON.' },
        { status: 400 }
      )
    );
  }

  const now = Date.now();
  const clientIp = getClientIp(req);
  const rateCheck = isRateLimited(clientIp, now);
  if (rateCheck.limited) {
    return withNoIndex(
      NextResponse.json(
        {
          ok: false,
          error:
            'Too many inquiries were sent from this connection. Please wait a little while before trying again, or reach us on our Contact page.',
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) },
        }
      )
    );
  }

  if (
    parsedRaw &&
    typeof parsedRaw === 'object' &&
    !Array.isArray(parsedRaw)
  ) {
    const honey = (parsedRaw as Record<string, unknown>).company_website;
    if (typeof honey === 'string' && honey.trim().length > 0) {
      if (isFormSubmission) {
        return withNoIndex(
          NextResponse.redirect(
            new URL('/plan-your-journey?submitted=1', req.url),
            303
          )
        );
      }
      return withNoIndex(NextResponse.json({ ok: true }));
    }
  }

  const normalized = normalizeRawInquiryInput(parsedRaw);
  const validation = inquirySchema.safeParse(normalized);

  if (!validation.success) {
    const flattened = validation.error.flatten().fieldErrors;
    return withNoIndex(
      NextResponse.json(
        {
          ok: false,
          error: 'Please check the highlighted fields and try again.',
          fieldErrors: flattened,
        },
        { status: 400 }
      )
    );
  }

  const inquiry = validation.data;

  if (
    (inquiry.company_website && inquiry.company_website.trim().length > 0) ||
    now - inquiry.startedAt < MIN_DWELL_MS
  ) {
    if (isFormSubmission) {
      return withNoIndex(
        NextResponse.redirect(
          new URL('/plan-your-journey?submitted=1', req.url),
          303
        )
      );
    }
    return withNoIndex(NextResponse.json({ ok: true }));
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const inquiryToEmail = process.env.INQUIRY_TO_EMAIL?.trim();
  const inquiryFromEmail = process.env.INQUIRY_FROM_EMAIL?.trim();

  const companyEmail = buildCompanyNotificationEmail(inquiry);
  const confirmationEmail = buildTravellerConfirmationEmail(inquiry);

  if (!resendApiKey || !inquiryToEmail || !inquiryFromEmail) {
    if (process.env.NODE_ENV === 'production') {
      console.error(
        '[inquiry] Email delivery is not configured in production environment.'
      );
      return withNoIndex(
        NextResponse.json(
          {
            ok: false,
            error:
              'Email delivery is currently unavailable. Please reach us directly via the Contact page.',
          },
          { status: 503 }
        )
      );
    }

    console.info('[inquiry:dev-preview]', {
      subject: companyEmail.subject,
      travellers: inquiry.travellers,
      interest: inquiry.interest,
      tourSlug: inquiry.tourSlug ?? null,
      destinationSlug: inquiry.destinationSlug ?? null,
      inquiryType: inquiry.inquiryType ?? null,
      confirmationSubject: confirmationEmail.subject,
    });

    if (isFormSubmission) {
      return withNoIndex(
        NextResponse.redirect(
          new URL('/plan-your-journey?submitted=1&dev=1', req.url),
          303
        )
      );
    }
    return withNoIndex(NextResponse.json({ ok: true, dev: true }));
  }

  const resend = new Resend(resendApiKey);

  try {
    const companyResult = await resend.emails.send({
      from: inquiryFromEmail,
      to: inquiryToEmail,
      replyTo: companyEmail.replyTo,
      subject: companyEmail.subject,
      html: companyEmail.html,
      text: companyEmail.text,
    });

    if (companyResult.error) {
      console.error('[inquiry] Company email rejected:', {
        name: companyResult.error.name,
        message: companyResult.error.message,
      });
      return withNoIndex(
        NextResponse.json(
          {
            ok: false,
            error:
              'We could not send your inquiry right now. Please try again in a moment or write to us via the Contact page.',
          },
          { status: 502 }
        )
      );
    }
  } catch (error) {
    console.error('[inquiry] Company email send failed:', {
      message: error instanceof Error ? error.message : 'Unknown error',
    });
    return withNoIndex(
      NextResponse.json(
        {
          ok: false,
          error:
            'We could not send your inquiry right now. Please try again in a moment or write to us via the Contact page.',
        },
        { status: 502 }
      )
    );
  }

  try {
    const confirmResult = await resend.emails.send({
      from: inquiryFromEmail,
      to: inquiry.email,
      replyTo: inquiryToEmail,
      subject: confirmationEmail.subject,
      html: confirmationEmail.html,
      text: confirmationEmail.text,
    });

    if (confirmResult.error) {
      console.error('[inquiry] Confirmation email rejected:', {
        name: confirmResult.error.name,
        message: confirmResult.error.message,
      });
    }
  } catch (error) {
    console.error('[inquiry] Confirmation email send failed:', {
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }

  if (isFormSubmission) {
    return withNoIndex(
      NextResponse.redirect(
        new URL('/plan-your-journey?submitted=1', req.url),
        303
      )
    );
  }

  return withNoIndex(NextResponse.json({ ok: true }));
}
