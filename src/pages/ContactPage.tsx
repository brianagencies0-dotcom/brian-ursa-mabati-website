import { useRef } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { KisumuMap } from '../components/KisumuMap';
import { SITE } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import type { Theme } from '../hooks/useTheme';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface ContactPageProps {
  theme: Theme;
}

export function ContactPage({ theme }: ContactPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef);

  usePageMeta({
    title: 'Contact & Roofing Quote – Brian Agencies Kisumu',
    description:
      'Request a URSA Mabati roofing quotation from our Kisumu sales desk. Complete four quick steps for WhatsApp or call +254 741 776 468.',
  });

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <header data-reveal className="max-w-[700px] mb-12">
          <p className="type-mono text-[var(--color-text-muted)]">
            Contact · Kisumu Sales Desk
          </p>
          <h1 className="mt-3 type-h1 font-bold text-[var(--color-text)]">
            Request a roofing{' '}
            <span className="inline-block bg-[var(--color-text)] text-[var(--color-bg)] px-2.5 py-0.5 rounded-[var(--radius-sm)]">
              quotation.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)] max-w-[56ch]">
            Complete four short steps to prepare your enquiry for WhatsApp, or
            call our Kisumu sales desk directly.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Primary multi-step enquiry form */}
          <div data-reveal className="lg:col-span-7">
            <EnquiryForm />
          </div>

          {/* Direct channels + interactive Kisumu map */}
          <aside data-reveal data-reveal-delay="0.1" className="lg:col-span-5 space-y-6">
            <div className="spotlight-card rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
              <h2 className="font-display font-semibold text-lg text-[var(--color-text)]">
                Sales desk channels
              </h2>

              <div className="space-y-4 text-sm">
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3.5 -mx-3.5 rounded-[var(--radius-md)] hover:bg-[var(--color-surface-2)] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[var(--color-accent)] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-[var(--color-text)]">
                      WhatsApp Brian Agencies
                    </p>
                    <p className="text-[var(--color-text-muted)] tabular-nums mt-0.5">
                      {SITE.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE.phoneHref}
                  className="flex items-start gap-3 p-3.5 -mx-3.5 rounded-[var(--radius-md)] hover:bg-[var(--color-surface-2)] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[var(--color-accent)] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-[var(--color-text)]">
                      Call our sales desk
                    </p>
                    <p className="text-[var(--color-text-muted)] tabular-nums mt-0.5">
                      {SITE.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 pt-1">
                  <MapPin className="w-5 h-5 text-[var(--color-accent)] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-[var(--color-text)]">
                      {SITE.city}, {SITE.country}
                    </p>
                    <p className="text-[var(--color-text-muted)] mt-0.5">
                      Free delivery in Kisumu and surrounding areas. Enquiries
                      handled across Kenya.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <KisumuMap theme={theme} />
          </aside>
        </div>
      </div>
    </div>
  );
}
