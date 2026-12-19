import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../components/CtaBand';
import { SITE } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

export function TermsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef);

  usePageMeta({
    title: 'Terms of Service – Brian Agencies Kisumu',
    description:
      'Brian Agencies terms of service for roofing quotations, delivery, and WhatsApp enquiries in Kisumu, Kenya.',
  });

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <header data-reveal className="max-w-[740px] mb-12">
          <p className="type-mono text-[var(--color-text-muted)] mb-3">
            Terms · Brian Agencies
          </p>
          <h1 className="type-h1 font-bold text-[var(--color-text)]">
            Terms of{' '}
            <span className="inline-block bg-[var(--color-text)] text-[var(--color-bg)] px-2.5 py-0.5 rounded-[var(--radius-sm)]">
              service.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)] max-w-[56ch]">
            These terms govern your use of the Brian Agencies website and your
            enquiries for URSA Mabati roofing products and quotations in Kenya.
          </p>
        </header>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            No prices listed
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            Sheet prices are not listed on this website because roofing steel
            prices shift with material costs, profile selection, and order
            quantities. Send your project details to our sales desk on WhatsApp
            for current pricing.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            Quotations
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            Quotations are prepared from your roof plan, sheet count, preferred
            colour, and delivery county. A quotation is an estimate, not a firm
            offer, until confirmed by Brian Agencies in writing or through
            WhatsApp.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            Delivery
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            Free delivery is available within Kisumu and surrounding areas. For
            projects in other counties, dispatch options and transport
            arrangements are confirmed as part of your quotation. Delivery
            timelines depend on stock availability and transport scheduling.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            Independent sales representative
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            {SITE.name} is an independent URSA Mabati sales representative based
            in Kisumu. We are not the manufacturer. We provide product
            information, quotation support, ordering assistance, and customer
            follow-up. All product claims, warranties, and specifications are
            subject to URSA Building Material.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            Enquiries via WhatsApp
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            Enquiries sent through this website open directly in WhatsApp
            ({SITE.phoneDisplay}). By sending a message you agree to our
            processing your details as described in our Privacy Policy.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            Contact
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            For questions about these terms, contact Brian Agencies on WhatsApp
            ({SITE.phoneDisplay}) or call {SITE.phoneDisplay}. Our sales desk
            responds during business hours.
          </p>
        </section>
      </div>

      <CtaBand />
    </div>
  );
}
