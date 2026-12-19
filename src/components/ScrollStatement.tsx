import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LINE_ONE = 'Anyone can quote iron sheets.'.split(' ');
const LINE_TWO = 'We help you specify the right roof.'.split(' ');

export function ScrollStatement() {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('[data-scrub-word]');
      gsap.fromTo(
        words,
        { opacity: 0.16, y: 12 },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.6,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Our approach"
      className="py-24 sm:py-36 px-5 sm:px-8"
    >
      <div className="max-w-[980px] mx-auto text-center">
        <p className="font-display font-semibold text-[clamp(1.8rem,4.6vw,3.65rem)] leading-[1.12] tracking-[-0.035em] text-[var(--color-text)]">
          {LINE_ONE.map((word, index) => (
            <span
              key={`l1-${index}`}
              className="inline-block mr-[0.26em] last:mr-0"
            >
              {word}
            </span>
          ))}
        </p>

        <p className="font-display font-semibold text-[clamp(1.8rem,4.6vw,3.65rem)] leading-[1.12] tracking-[-0.035em] text-[var(--color-text)] mt-1.5">
          {LINE_TWO.map((word, index) => (
            <span
              key={`l2-${index}`}
              data-scrub-word
              className="inline-block mr-[0.26em] last:mr-0 will-change-[opacity,transform]"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
