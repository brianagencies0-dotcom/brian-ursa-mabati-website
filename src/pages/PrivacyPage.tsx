import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../components/CtaBand';
import { SITE, LEGAL_LINKS } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

export function PrivacyPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef);

  usePageMeta({
    title: 'Privacy Policy – Brian Agencies Kisumu',
    description:
      'Brian Agencies privacy policy. How we handle your information when you request a URSA Mabati roofing quotation on WhatsApp.',
  });

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <header data-reveal className="max-w-[740px] mb-12">
          <p className="type-mono text-[var(--color-text-muted)] mb-3">
            Privacy · Brian Agencies
          </p>
          <h1 className="type-h1 font-bold text-[var(--color-text)]">
            Privacy{' '}
            <span className="inline-block bg-[var(--color-text)] text-[var(--color-bg)] px-2.5 py-0.5 rounded-[var(--radius-sm)]">
              policy.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)] max-w-[56ch]">
            This privacy policy explains how Brian Agencies collects, uses, and
            protects your personal information when you request a roofing
            quotation through our website or WhatsApp sales desk.
          </p>
        </header>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            Information we collect
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            When you send us an enquiry through our contact form or WhatsApp, we
            collect the details you choose to share: your name, phone number,
            location, project type, roofing profile interest, and any notes
            about your build. We do not collect personal information through any
            other means.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            How we use your information
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            We use your details to prepare and share a roofing quotation, confirm
            delivery options, and follow up on your enquiry through our Kisumu
            sales desk. Your information is not sold or shared with third
            parties except as needed to coordinate delivery of your order.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            WhatsApp enquiries
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            Enquiries sent through our website open directly in WhatsApp
            ({SITE.phoneDisplay}). WhatsApp is operated by Meta and is subject
            to WhatsApp's own privacy terms. Brian Agencies does not control how
            WhatsApp processes your data.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            Your rights
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            You may ask us to correct or delete your personal information at any
            time. Contact our sales desk on WhatsApp ({SITE.phoneDisplay}) or
            call {SITE.phoneDisplay} and we will respond during business hours.
          </p>
        </section>

        <section data-reveal className="space-y-8 max-w-[56ch]">
          <h2 className="type-h2 font-semibold text-[var(--color-text)]">
            Questions
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            If you have questions about this privacy policy, message our sales
            desk on WhatsApp or call {SITE.phoneDisplay}.
          </p>
        </section>
      </div>

      <CtaBand />
    </div>
  );
}
