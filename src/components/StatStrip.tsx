import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FACT_STRIP } from '../data/site';

gsap.registerPlugin(ScrollTrigger);

export function StatStrip() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-stat-item]');
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: scope,
          start: 'top 88%',
          once: true,
        },
      });

      const counters = gsap.utils.toArray<HTMLElement>('[data-count-target]');
      counters.forEach((node) => {
        const target = Number(node.dataset.countTarget ?? 0);
        const suffix = node.dataset.countSuffix ?? '';
        const obj = { value: 0 };

        gsap.to(obj, {
          value: target,
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${Math.round(obj.value)}${suffix}`;
          },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="company-overview"
      ref={sectionRef}
      aria-label="Company facts"
      className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-10 sm:pt-14 scroll-mt-24"
    >
      <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--color-border)]">
        {FACT_STRIP.map((fact, idx) => {
          const hasCounter = 'numericTarget' in fact;
          const borderClasses = [
            idx < 3 ? 'border-b border-[var(--color-border)]' : '',
            idx === 2 ? 'sm:border-b-0' : '',
            'lg:border-b-0',
            idx % 2 === 0 ? 'sm:border-r sm:border-[var(--color-border)] sm:pr-8' : 'sm:pl-8',
            idx > 0 ? 'lg:border-l lg:border-r-0 lg:border-[var(--color-border)] lg:px-8' : 'lg:pr-8 lg:pl-0 lg:border-r-0',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <div
              key={fact.label}
              data-stat-item
              className={`py-6 sm:py-8 lg:py-9 ${borderClasses}`}
            >
              <dt className="type-mono text-[var(--color-text-muted)]">
                {fact.label}
              </dt>
              <dd
                data-count-target={hasCounter ? fact.numericTarget : undefined}
                data-count-suffix={hasCounter ? fact.suffix : undefined}
                className="mt-2 font-display font-bold text-[clamp(1.7rem,2.8vw,2.3rem)] leading-none tracking-[-0.03em] text-[var(--color-text)] tabular-nums"
              >
                {fact.value}
              </dd>
              <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-snug">
                {fact.detail}
              </p>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
