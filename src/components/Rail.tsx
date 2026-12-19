import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProductCategory } from '../data/products';
import { ProductCard } from './ProductCard';

gsap.registerPlugin(ScrollTrigger);

interface RailProps {
  title: string;
  subtitle: string;
  products: ProductCategory[];
  onInspect?: (product: ProductCategory) => void;
}

/**
 * Horizontal showcase rail modeled on style.ai.id's signature numeral cards.
 * Uses honest category reference numbers (01..05), not fabricated sales rankings.
 */
export function Rail({ title, subtitle, products, onInspect }: RailProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-rail-card]', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: scope,
          start: 'top 82%',
          once: true,
        },
      });

      // Subtle vertical counter-drift on oversized architectural numerals
      const numerals = gsap.utils.toArray<HTMLElement>('[data-rail-numeral]');
      numerals.forEach((num, idx) => {
        gsap.fromTo(
          num,
          { y: idx % 2 === 0 ? 18 : 28 },
          {
            y: idx % 2 === 0 ? -14 : -8,
            ease: 'none',
            scrollTrigger: {
              trigger: scope,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.78, 410);
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-profiles-heading"
      className="py-16 sm:py-24 overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="type-mono text-[var(--color-text-muted)] mb-2">
              Category index 01–0{products.length}
            </p>
            <h2
              id="featured-profiles-heading"
              className="type-h2 font-semibold text-[var(--color-text)]"
            >
              {title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)] max-w-[54ch]">
              {subtitle}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label="Scroll profiles left"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-border-strong)] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label="Scroll profiles right"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-border-strong)] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-7 sm:gap-9 overflow-x-auto no-scrollbar snap-x snap-mandatory pt-14 sm:pt-16 pb-6 -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {products.map((product, index) => (
            <div
              key={product.slug}
              data-rail-card
              className="group/rail-item relative snap-start shrink-0 w-[82vw] max-w-[332px] sm:w-[324px] lg:w-[344px]"
            >
              {/* Oversized translucent architectural index numeral behind floating card */}
              <span
                data-rail-numeral
                aria-hidden="true"
                className="rail-numeral absolute -top-14 sm:-top-16 -left-2 z-0 text-[6rem] sm:text-[7.25rem] will-change-transform"
              >
                0{index + 1}
              </span>

              <div className="relative z-10 h-full">
                <ProductCard product={product} onInspect={onInspect} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
