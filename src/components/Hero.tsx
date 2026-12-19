import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ChevronRight, MessageCircle } from 'lucide-react';
import { SITE } from '../data/site';
import type { Theme } from '../hooks/useTheme';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { KineticButton } from './KineticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  theme: Theme;
}

export function Hero({ theme }: HeroProps) {
  const isDark = theme === 'dark';
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      introTl
        .from(mediaWrapRef.current, {
          scale: 1.07,
          duration: 1.05,
          ease: 'power3.out',
        })
        .from(
          '[data-hero-eyebrow]',
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
          },
          0.06
        )
        .from(
          '[data-hero-line]',
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
          },
          0.1
        )
        .from(
          '[data-hero-sub]',
          {
            y: 16,
            opacity: 0,
            duration: 0.56,
          },
          0.26
        )
        .from(
          '[data-hero-actions]',
          {
            y: 14,
            opacity: 0,
            duration: 0.52,
          },
          0.34
        )
        .from(
          '[data-hero-scroll]',
          {
            opacity: 0,
            y: 8,
            duration: 0.45,
          },
          0.44
        );

      // Scrubbed ScrollTrigger depth parallax (inspired by trans-cendance.vercel.app)
      gsap.to(mediaWrapRef.current, {
        yPercent: 12,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -48,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative w-full min-h-[720px] sm:min-h-[750px] md:min-h-[82svh] lg:min-h-[90svh] max-h-[980px] overflow-hidden rounded-b-[1.5rem] sm:rounded-b-[2rem] lg:rounded-b-[2.5rem] bg-[var(--color-bg)] flex items-end md:items-center"
    >
      {/* Single recreated Kenyan bungalow photo focused on the multi-hipped matte charcoal roof */}
      <div
        ref={mediaWrapRef}
        className="absolute inset-x-0 top-0 h-[48%] sm:h-[50%] md:inset-0 md:h-full w-full will-change-transform"
      >
        <img
          src={SITE.heroImageLight}
          alt="Finished Kenyan dressed-stone bungalow featuring a crisp multi-hipped matte charcoal stepped metal tile roof, white fascia boards, and gutters"
          width={1376}
          height={768}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-[64%_22%] sm:object-[64%_22%] md:object-[58%_24%] lg:object-[50%_28%] transition-[filter] duration-700 ease-out ${
            isDark
              ? 'brightness-[0.58] contrast-[1.08] saturate-[0.82]'
              : 'brightness-[1.01] contrast-[1.03]'
          }`}
        />
      </div>

      {/* Measured contrast scrim + subtle film grain */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-500 ${
          isDark ? 'hero-scrim-dark' : 'hero-scrim-light'
        }`}
      />
      <div aria-hidden="true" className="grain-overlay absolute inset-0" />

      {/* Left-aligned tight-tracked architectural headline */}
      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-[348px] pb-11 sm:pt-[370px] sm:pb-14 md:py-28 lg:pt-32 will-change-transform"
      >
        <div className="max-w-[820px]">
          <p
            data-hero-eyebrow
            className="type-mono text-[var(--color-text-muted)] mb-3.5 sm:mb-5"
          >
            {SITE.name} · {SITE.city}, {SITE.country}
          </p>

          <h1 className="type-display font-bold text-[var(--color-text)]">
            <span className="reveal-mask">
              <span data-hero-line className="block">
                Roofing you can
              </span>
            </span>
            <span className="reveal-mask">
              <span data-hero-line className="block">
                specify with confidence.
              </span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-5 sm:mt-6 text-[1rem] sm:text-[1.08rem] leading-[1.6] text-[var(--color-text-muted)] max-w-[38ch] md:max-w-[36ch] lg:max-w-[39ch]"
          >
            URSA Mabati profiles, technical guidance, and clear quotations from
            our Kisumu sales desk for residential and commercial builds across
            Kenya.
          </p>

          <div
            data-hero-actions
            className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <KineticButton
              href={buildGeneralWhatsAppUrl()}
              external
              label="Get a quotation"
              icon={<MessageCircle className="w-4 h-4" />}
              className="min-h-[50px] px-6 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] text-[0.95rem] font-medium shadow-sm"
            />

            <KineticButton
              to="/products"
              label="Explore profiles"
              trailingIcon={<ChevronRight className="w-4 h-4" />}
              className="min-h-[50px] px-5 rounded-full border border-[var(--color-border-strong)]/80 bg-[var(--color-surface)]/88 backdrop-blur-md text-[var(--color-text)] hover:border-[var(--color-accent)] text-[0.95rem] font-medium"
            />
          </div>
        </div>
      </div>

      {/* Subtle architectural scroll cue */}
      <a
        href="#company-overview"
        data-hero-scroll
        className="hidden md:inline-flex items-center gap-1.5 absolute bottom-7 right-10 z-10 type-mono text-[var(--color-text)]/80 hover:text-[var(--color-text)] bg-[var(--color-surface)]/60 backdrop-blur-md border border-[var(--color-border)]/70 rounded-full px-3.5 py-1.5 transition-colors"
      >
        <span>Scroll to explore</span>
        <ArrowDownRight className="w-3.5 h-3.5" />
      </a>
    </section>
  );
}
