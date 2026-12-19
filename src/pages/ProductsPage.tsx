import { useRef, useState } from 'react';
import { Compare } from '../components/Compare';
import { CtaBand } from '../components/CtaBand';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { PRODUCTS, type ProductCategory } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { toggleCompareSelection } from '../utils/compare';

export function ProductsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [inspectedProduct, setInspectedProduct] = useState<ProductCategory | null>(
    null
  );

  useReveal(pageRef);

  usePageMeta({
    title: 'URSA Mabati Roofing Profiles – Brian Agencies Kisumu',
    description:
      'Browse seven URSA Mabati roofing categories, compare up to three profiles side by side, and request current pricing on WhatsApp in Kenya.',
  });

  const [compareSlugs, setCompareSlugs] = useState<string[]>([
    'box-profile',
    'eurotile',
  ]);

  const handleToggleCompare = (slug: string) => {
    setCompareSlugs((prev) => toggleCompareSelection(prev, slug));
  };

  const selectedProducts = compareSlugs
    .map((slug) => PRODUCTS.find((product) => product.slug === slug))
    .filter((item): item is (typeof PRODUCTS)[number] => Boolean(item));

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* Page header */}
        <header data-reveal className="max-w-[740px] mb-12">
          <p className="type-mono text-[var(--color-text-muted)]">
            URSA Mabati categories · Request current pricing
          </p>
          <h1 className="mt-3 type-h1 font-bold text-[var(--color-text)]">
            Roofing{' '}
            <span className="inline-block bg-[var(--color-text)] text-[var(--color-bg)] px-2.5 py-0.5 rounded-[var(--radius-sm)]">
              profiles
            </span>{' '}
            for Kenyan builds.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)] max-w-[58ch]">
            Every sheet category below opens an inspection overview or links
            straight to our enquiry form with your chosen profile selected.
            Prices shift with order size and steel rates, so our sales desk
            confirms exact figures on WhatsApp.
          </p>
        </header>

        {/* Side-by-side comparison */}
        <div data-reveal className="mb-12">
          <Compare
            selectedProducts={selectedProducts}
            onRemove={(slug) =>
              setCompareSlugs((prev) => prev.filter((item) => item !== slug))
            }
            onClear={() => setCompareSlugs([])}
          />
        </div>

        {/* All 7 product categories */}
        <section aria-label="Roofing profile catalogue" className="pb-16 sm:pb-24">
          <div
            data-reveal-stagger
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                showCompare
                showDescription
                isCompared={compareSlugs.includes(product.slug)}
                onToggleCompare={handleToggleCompare}
                onInspect={setInspectedProduct}
              />
            ))}
          </div>
        </section>

        {/* Honest FAQ */}
        <section
          aria-labelledby="faq-heading"
          data-reveal
          className="py-16 sm:py-20 border-t border-[var(--color-border)] grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="type-h2 font-semibold text-[var(--color-text)]"
            >
              Common questions
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
              Straight answers on pricing, delivery around Kisumu and other
              counties, and how our quotation process works.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </section>
      </div>

      <CtaBand />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
      />
    </div>
  );
}
