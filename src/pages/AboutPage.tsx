import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { KineticButton } from '../components/KineticButton';
import { ShaderBackdrop } from '../components/ShaderBackdrop';
import { COMPANY_OPERATIONS, SITE } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

const COVERAGE_POINTS = [
  { label: 'Headquarters', value: 'Kisumu, Kenya' },
  { label: 'Local delivery', value: 'Free in Kisumu and nearby areas' },
  { label: 'Service reach', value: 'Residential and commercial builds nationwide' },
  { label: 'Enquiry channel', value: 'Direct WhatsApp & phone sales desk' },
];

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef);

  usePageMeta({
    title: 'About Brian Agencies – Roofing Sales Desk Kisumu',
    description:
      'Independent URSA Mabati sales company in Kisumu, Kenya offering profile guidance, clear quotations, and free local delivery across Kisumu.',
  });

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* Company header */}
        <header data-reveal className="max-w-[820px] mb-16 sm:mb-20">
          <p className="type-mono text-[var(--color-text-muted)]">
            Company · {SITE.city}, {SITE.country}
          </p>
          <h1 className="mt-3 type-h1 font-bold text-[var(--color-text)]">
            A roofing sales company built on{' '}
            <span className="inline-block bg-[var(--color-text)] text-[var(--color-bg)] px-2.5 py-0.5 rounded-[var(--radius-sm)]">
              direct answers.
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)] max-w-[62ch]">
            {SITE.name} is an independent URSA Mabati sales business serving
            homeowners, fundis, developers, and contractors across Kenya. For
            more than seven years our team has helped builds move from roof
            drawings to accurate quotations and coordinated delivery.
          </p>
        </header>

        {/* Architectural Operations Overview panel (replaces old personal portrait card) */}
        <section
          aria-labelledby="operations-overview-heading"
          className="mb-16 sm:mb-24"
        >
          <div
            data-reveal
            className="relative overflow-hidden rounded-[var(--radius-hero)] border border-[var(--color-band-border)] bg-[var(--color-band-bg)] text-[var(--color-band-text)] p-8 sm:p-12 lg:p-14"
          >
            <ShaderBackdrop variant="dark" />
            <div aria-hidden="true" className="light-beam-diagonal absolute inset-0" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="type-mono text-[var(--color-band-muted)]">
                  Kisumu Operations & Coverage
                </p>
                <h2
                  id="operations-overview-heading"
                  className="mt-3 font-display font-bold text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.09] tracking-[-0.03em]"
                >
                  From western Kenya to active sites across the country.
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--color-band-muted)] max-w-[56ch]">
                  Our sales desk operates out of Kisumu, giving clients a single
                  structured channel for profile comparisons, ridge matching,
                  current steel pricing, and dispatch updates without automated
                  call queues.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <KineticButton
                    href={buildGeneralWhatsAppUrl()}
                    external
                    label="Speak with our sales desk"
                    icon={<MessageCircle className="w-4 h-4" />}
                    className="min-h-[48px] px-6 rounded-full bg-[#f0f4f1] text-[#070b09] hover:bg-white text-sm font-medium"
                  />
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-2 min-h-[44px] px-2 text-sm text-[var(--color-band-muted)] hover:text-white tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{SITE.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <dl className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 border-t lg:border-t-0 lg:border-l border-white/12 pt-6 lg:pt-0 lg:pl-10">
                {COVERAGE_POINTS.map((point) => (
                  <div key={point.label} className="flex flex-col gap-0.5">
                    <dt className="type-mono text-[var(--color-band-muted)]">
                      {point.label}
                    </dt>
                    <dd className="text-sm sm:text-base font-medium text-[#f0f4f1]">
                      {point.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* What we handle — 4 core operational services */}
        <section
          aria-labelledby="what-we-do-heading"
          className="py-12 sm:py-16 border-t border-[var(--color-border)]"
        >
          <div
            data-reveal
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          >
            <h2
              id="what-we-do-heading"
              className="type-h2 font-semibold text-[var(--color-text)]"
            >
              What our team handles
            </h2>
            <p className="type-mono text-[var(--color-text-muted)] inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" />
              <span>Serving Kisumu and counties across Kenya</span>
            </p>
          </div>

          <div
            data-reveal-stagger
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {COMPANY_OPERATIONS.map((service) => (
              <div
                key={service.index}
                className="spotlight-card rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
              >
                <span className="type-mono text-[var(--color-text-muted)]">
                  {service.index}
                </span>
                <h3 className="mt-3 font-display font-semibold text-xl text-[var(--color-text)]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                  {service.body}
                </p>
              </div>
            ))}
          </div>

          {/* Delivery commitment strip */}
          <div
            data-reveal
            className="mt-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <Truck className="w-5 h-5 text-[var(--color-accent)] mt-0.5 shrink-0" />
              <div>
                <p className="font-display font-semibold text-base text-[var(--color-text)]">
                  Free delivery within Kisumu and surrounding areas
                </p>
                <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
                  For sites outside Kisumu County, our sales desk confirms
                  dispatch scheduling and transport options inside your quotation.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Check delivery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Quiet company leadership line + independent URSA disclosure */}
        <section
          aria-labelledby="disclosure-heading"
          data-reveal
          className="py-14 border-t border-[var(--color-border)] flex flex-col md:flex-row md:items-center justify-between gap-8"
        >
          <div className="max-w-[640px]">
            <p className="type-mono text-[var(--color-text-muted)]">
              Representation disclosure
            </p>
            <h2
              id="disclosure-heading"
              className="mt-2 font-display font-semibold text-xl sm:text-2xl text-[var(--color-text)]"
            >
              {SITE.legalNote}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
              {SITE.name} operates independently from URSA Building Material.
              Our sales desk provides product information, quotation support,
              and order follow-through for URSA Mabati roofing products across
              Kenya.
            </p>
            <p className="mt-3 text-sm text-[var(--color-text-muted)]">
              Led by {SITE.leadRep}, {SITE.leadRepRole}.
            </p>
          </div>

          <div className="shrink-0 rounded-[var(--radius-md)] bg-white border border-[var(--color-border)] px-6 py-4 inline-flex items-center justify-center self-start md:self-center shadow-sm">
            <img
              src={SITE.ursaLogo}
              alt="URSA Building Material logo"
              width={220}
              height={64}
              referrerPolicy="no-referrer"
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </div>
        </section>
      </div>

      <CtaBand />
    </div>
  );
}
