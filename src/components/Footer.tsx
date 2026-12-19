import { Link } from 'react-router-dom';
import { LEGAL_LINKS, NAV_LINKS, SITE } from '../data/site';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-12 sm:pt-16 pb-24 sm:pb-20">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-[440px]">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display font-bold text-lg tracking-[-0.03em] text-[var(--color-text)]"
            >
              <img
                src={SITE.logo}
                alt="Brian Agencies logo"
                width={220}
                height={64}
                referrerPolicy="no-referrer"
                className="shrink-0 h-5 sm:h-6 w-auto object-contain"
              />
              <span>{SITE.name}</span>
            </Link>
            <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed">
              URSA Mabati roofing enquiries, profile guidance, and quotations
              from our {SITE.city} sales desk, serving residential and
              commercial builds across {SITE.country}.
            </p>
            <p className="mt-4 type-mono text-[var(--color-text-muted)]">
              {SITE.legalNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-12 sm:gap-16">
            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">
                Pages
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    to="/"
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">
                Legal
              </h2>
              <ul className="space-y-2.5">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                  >
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">
                Sales Desk
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                  >
                    WhatsApp quotation
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.phoneHref}
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors tabular-nums"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li className="text-sm text-[var(--color-text-muted)]">
                  {SITE.city}, {SITE.country}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:pr-32 text-xs text-[var(--color-text-muted)]">
          <p>{SITE.name}. {SITE.legalNote}.</p>
          <p>Free delivery in Kisumu and surrounding areas.</p>
        </div>
      </div>
    </footer>
  );
}
