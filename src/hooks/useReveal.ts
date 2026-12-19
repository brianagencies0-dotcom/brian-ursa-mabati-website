import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Attaches GPU-friendly GSAP ScrollTrigger staggered entrance animations
 * to elements marked with `[data-reveal]` inside the scoped container ref.
 * Automatically honors prefers-reduced-motion and cleans up on unmount.
 */
export function useReveal(containerRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = containerRef.current;
    if (!scope) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const singles = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      singles.forEach((el) => {
        const delay = Number(el.dataset.revealDelay ?? 0);
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.78,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      const groups = gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]');
      groups.forEach((group) => {
        const children = Array.from(group.children) as HTMLElement[];
        if (!children.length) return;
        gsap.from(children, {
          y: 24,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, [containerRef]);
}
