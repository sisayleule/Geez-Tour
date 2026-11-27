import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { footerColumns } from '@/content/navigation';
import { siteConfig, uiLabels } from '@/content/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-surface="dark"
      className="bg-ink-deep text-parchment border-t border-parchment/10"
    >
      <Container>
        <div className="py-16 md:py-20 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center whitespace-nowrap py-1.5"
              aria-label={uiLabels.homeAriaLabel}
            >
              <Image
                src="/images/logo-transparent.png"
                alt={siteConfig.name}
                width={64}
                height={64}
                className="h-16 w-auto brightness-0 invert"
              />
              <span className="sr-only"> home</span>
            </Link>
            <p className="text-sm text-parchment/80 max-w-xs leading-relaxed">
              {siteConfig.footerDescription}
            </p>
            <p className="text-xs tracking-wide text-gold-light">
              {siteConfig.tagline}
            </p>
          </div>

          <nav
            aria-label={uiLabels.footerNavAria}
            className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8"
          >
            {footerColumns.map((column) => (
              <div key={column.heading} className="space-y-3.5">
                <h2 className="eyebrow-geez text-gold-light font-body">
                  {column.heading}
                </h2>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-parchment/80 hover:text-parchment underline-offset-4 hover:underline transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="eyebrow-geez text-gold-light font-body">
              {uiLabels.contactHeading}
            </h2>
            <address className="not-italic text-sm text-parchment/80 space-y-2 leading-relaxed">
              <p>{siteConfig.contact.address}</p>
              <p>{siteConfig.contact.phone}</p>
              <p>{siteConfig.contact.email}</p>
            </address>
          </div>
        </div>

        <div className="py-6 border-t border-parchment/10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-parchment/75">
          <p>
            © {currentYear} {siteConfig.copyrightName}
          </p>
          <p>{siteConfig.licenceLine}</p>
        </div>
      </Container>
    </footer>
  );
}
