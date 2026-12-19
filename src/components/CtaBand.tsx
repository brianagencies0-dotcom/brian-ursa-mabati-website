import { useRef } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { useReveal } from '../hooks/useReveal';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { KineticButton } from './KineticButton';
import { ShaderBackdrop } from './ShaderBackdrop';

export function CtaBand() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cta-band-heading"
      className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-14 sm:py-20 lg:py-24"
    >
      <div
        data-reveal
        className="relative overflow-hidden rounded-[var(--radius-hero)] border border-[var(--color-band-border)] cta-beam-band px-6 sm:px-12 lg:px-16 py-16 sm:py-24 text-[var(--color-band-text)] shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
      >
        {/* Animated morphing gradient shader (FireCMS Neat + Grainient Supply aesthetic) */}
        <ShaderBackdrop variant="dark" />

        {/* Architectural diagonal light beam sheen */}
        <div aria-hidden="true" className="light-beam-diagonal absolute inset-0" />

        <div className="relative z-10 max-w-[700px]">
          <p className="type-mono text-[var(--color-band-muted)]">
            {SITE.name} · {SITE.city} Sales Desk
          </p>

          <h2
            id="cta-band-heading"
            className="mt-4 font-display font-bold text-[clamp(1.9rem,4.2vw,3.3rem)] leading-[1.08] tracking-[-0.032em]"
          >
            Ready for a{' '}
            <span className="inline-block bg-[#f0f4f1] text-[#070b09] px-3 py-0.5 rounded-[var(--radius-sm)]">
              clear quotation
            </span>{' '}
            for your roof?
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[var(--color-band-muted)] max-w-[54ch]">
            Message our sales desk on WhatsApp with your roof plan or preferred
            profile, or open our four-step enquiry form to organise your project
            details first.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <KineticButton
              href={buildGeneralWhatsAppUrl()}
              external
              label="Message on WhatsApp"
              icon={<MessageCircle className="w-4 h-4" />}
              className="min-h-[50px] px-6 rounded-full bg-[#f0f4f1] text-[#070b09] hover:bg-white text-[0.95rem] font-medium"
            />

            <KineticButton
              to="/contact"
              label="Open enquiry form"
              className="min-h-[50px] px-6 rounded-full border border-[var(--color-band-border)] bg-white/[0.04] backdrop-blur-md text-[var(--color-band-text)] hover:bg-white/[0.1] text-[0.95rem] font-medium"
            />

            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 min-h-[44px] px-2 text-sm text-[var(--color-band-muted)] hover:text-[var(--color-band-text)] whitespace-nowrap transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
