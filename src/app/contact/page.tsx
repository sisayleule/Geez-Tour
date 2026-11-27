import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import { Container, PageBand, Section } from '@/components/layout';
import { JsonLd } from '@/components/tours';
import { Button, Eyebrow } from '@/components/ui';
import { contactPageContent } from '@/content';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildContactPageJsonLd,
  defaultOgImages,
} from '@/lib/seo';
import { getWhatsAppHref } from '@/lib/utils';

export const metadata: Metadata = {
  title: {
    absolute: contactPageContent.seo.title,
  },
  description: contactPageContent.seo.description,
  openGraph: {
    title: contactPageContent.seo.title,
    description: contactPageContent.seo.description,
    url: absoluteUrl('/contact'),
    type: 'website',
    images: defaultOgImages,
  },
  alternates: {
    canonical: '/contact',
  },
};

function hasPlaceholder(value: string): boolean {
  return value.includes('[') || value.includes(']');
}

function getBlockIcon(id: (typeof contactPageContent.blocks)[number]['id']) {
  switch (id) {
    case 'office':
      return MapPin;
    case 'email':
      return Mail;
    case 'phone':
      return Phone;
    case 'whatsapp':
      return MessageCircle;
  }
}

export default function ContactPage() {
  const whatsappHref = getWhatsAppHref(
    contactPageContent.actions.whatsappPrefillMessage
  );

  const contactJsonLd = buildContactPageJsonLd({
    name: contactPageContent.heading,
    description: contactPageContent.seo.description,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: contactPageContent.breadcrumb.home, path: '/' },
    { name: contactPageContent.breadcrumb.current, path: '/contact' },
  ]);

  return (
    <>
      <JsonLd data={contactJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <PageBand
        titleId="contact-page-title"
        breadcrumb={[
          { label: contactPageContent.breadcrumb.home, href: '/' },
          { label: contactPageContent.breadcrumb.current },
        ]}
        eyebrow={contactPageContent.eyebrow}
        heading={contactPageContent.heading}
        intro={contactPageContent.intro}
      />

      <Section tone="parchment" ariaLabelledBy="contact-methods-heading">
        <Container>
          <div className="space-y-10">
            <h2 id="contact-methods-heading" className="sr-only">
              {contactPageContent.eyebrow}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactPageContent.blocks.map((block) => {
                const Icon = getBlockIcon(block.id);
                const isBracketed = hasPlaceholder(block.value);
                const phoneDigits = block.value.replace(/[^+\d]/g, '');

                let valueNode = (
                  <p className="font-display text-xl sm:text-2xl font-semibold text-ink break-words">
                    {block.value}
                  </p>
                );

                if (!isBracketed) {
                  if (block.kind === 'email') {
                    valueNode = (
                      <a
                        href={`mailto:${block.value}`}
                        className="font-display text-xl sm:text-2xl font-semibold text-ink hover:text-green underline underline-offset-4 break-all transition-colors"
                      >
                        {block.value}
                      </a>
                    );
                  } else if (block.kind === 'phone' && phoneDigits) {
                    valueNode = (
                      <a
                        href={`tel:${phoneDigits}`}
                        className="font-display text-xl sm:text-2xl font-semibold text-ink hover:text-green underline underline-offset-4 transition-colors"
                      >
                        {block.value}
                      </a>
                    );
                  } else if (block.kind === 'whatsapp') {
                    valueNode = (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display text-xl sm:text-2xl font-semibold text-ink hover:text-green underline underline-offset-4 transition-colors"
                      >
                        {block.value}
                      </a>
                    );
                  }
                }

                return (
                  <div
                    key={block.id}
                    className="rounded-[2px] border border-parchment-deep bg-surface p-6 sm:p-8 space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        size={18}
                        className="text-green shrink-0"
                        aria-hidden="true"
                      />
                      <Eyebrow tone="light">{block.label}</Eyebrow>
                    </div>
                    {valueNode}
                    <p className="text-sm text-text-muted leading-relaxed">
                      {block.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-[2px] border border-parchment-deep bg-parchment-deep/45 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <p className="text-base text-ink max-w-xl leading-relaxed">
                {contactPageContent.closingNote}
              </p>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Button
                  href={contactPageContent.actions.planHref}
                  variant="primary"
                  size="lg"
                >
                  {contactPageContent.actions.planLabel}
                </Button>
                <Button
                  href={whatsappHref}
                  target={whatsappHref.startsWith('http') ? '_blank' : undefined}
                  rel={
                    whatsappHref.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  variant="outline"
                  tone="light"
                  size="lg"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>{contactPageContent.actions.whatsappLabel}</span>
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
