import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { Rail } from '../components/Rail';
import { ScrollStatement } from '../components/ScrollStatement';
import { ShaderBackdrop } from '../components/ShaderBackdrop';
import { StatStrip } from '../components/StatStrip';
import { GALLERY_ITEMS } from '../data/gallery';
import { POPULAR_PRODUCTS, PRODUCTS, type ProductCategory } from '../data/products';
import { ENQUIRY_STEPS } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import type { Theme } from '../hooks/useTheme';

interface HomePageProps {
  theme: Theme;
}

const RESIDENTIAL_PROFILES = PRODUCTS.filter((p) =>
  ['eurotile', 'roman-tile', 'versatile', 'decra'].includes(p.slug)
);

const COMMERCIAL_UTILITY_PROFILES = PRODUCTS.filter((p) =>
  ['box-profile', 'corrugated', 'accessories'].includes(p.slug)
);

export function HomePage({ theme }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [inspectedProduct, setInspectedProduct] = useState<ProductCategory | null>(
    null
  );

  useReveal(pageRef);

  usePageMeta({
    title: 'Brian Agencies – URSA Mabati Roofing Kisumu, Kenya',
    description:
      'Independent URSA Mabati sales company in Kisumu, Kenya. Compare roofing profiles, view real builds, and request a WhatsApp quotation today.',
  });

  const galleryPreview = GALLERY_ITEMS.slice(0, 3);

  return (
    <div ref={pageRef}>
      <Hero theme={theme} />

      <StatStrip />

      <ScrollStatement />

      <Rail
        title="Core roofing profiles"
        subtitle="Five frequently requested URSA Mabati profiles across Kenyan homes and commercial builds. Select any card to inspect details or request a quotation."
        products={POPULAR_PRODUCTS}
        onInspect={setInspectedProduct}
      />

      {/* Row 1 (style.ai.id grouped showcase rhythm): Residential Profiles */}
      <section
        aria-labelledby="residential-heading"
        className="py-12 sm:py-16 max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12"
      >
        <div
          data-reveal
          className="flex items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <h2
              id="residential-heading"
              className="type-h2 font-semibold text-[var(--color-text)]"
            >
              Residential tile profiles
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)] max-w-[56ch]">
              Stepped arched, deep-wave, and stone-coated profiles suited to family
              homes, villas, and estate developments.
            </p>
          </div>
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-accent)] whitespace-nowrap transition-colors"
          >
            <span>View all</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div
          data-reveal-stagger
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {RESIDENTIAL_PROFILES.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              onInspect={setInspectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Row 2: Commercial, Utility & Finishing Systems */}
      <section
        aria-labelledby="commercial-heading"
        className="pt-8 pb-20 sm:pb-24 max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12"
      >
        <div
          data-reveal
          className="flex items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <h2
              id="commercial-heading"
              className="type-h2 font-semibold text-[var(--color-text)]"
            >
              Commercial, utility & ridges
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)] max-w-[56ch]">
              Straight-ribbed box profile sheets, classic corrugated roofing, and
              colour-matched ridges and flashings.
            </p>
          </div>
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-accent)] whitespace-nowrap transition-colors"
          >
            <span>Compare profiles</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div
          data-reveal-stagger
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {COMMERCIAL_UTILITY_PROFILES.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              onInspect={setInspectedProduct}
            />
          ))}
        </div>

        <div className="mt-6 sm:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-[var(--color-text)] underline underline-offset-4 decoration-[var(--color-accent)]"
          >
            <span>Compare all profiles</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Process band layered over subtle animated morphing gradient + grain */}
      <section
        aria-labelledby="process-heading"
        className="relative overflow-hidden border-y border-[var(--color-border)] py-20 sm:py-28"
      >
        <ShaderBackdrop variant="section" theme={theme} />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          <div data-reveal className="max-w-[580px] mb-12 sm:mb-14">
            <p className="type-mono text-[var(--color-text-muted)] mb-2">
              How we work
            </p>
            <h2
              id="process-heading"
              className="type-h2 font-semibold text-[var(--color-text)]"
            >
              From roof plan to quotation in three steps.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text-muted)]">
              Direct conversation with our Kisumu sales desk, no automated queues.
            </p>
          </div>

          <ol
            data-reveal-stagger
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {ENQUIRY_STEPS.map((step) => (
              <li
                key={step.number}
                className="spotlight-card rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md p-6 sm:p-8"
              >
                <span className="type-mono text-[var(--color-text-muted)]">
                  Step {step.number}
                </span>
                <h3 className="mt-3 font-display font-semibold text-xl text-[var(--color-text)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery teaser row */}
      <section
        aria-labelledby="gallery-teaser-heading"
        className="py-18 sm:py-24 max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12"
      >
        <div
          data-reveal
          className="flex items-end justify-between gap-4 mb-10"
        >
          <div>
            <h2
              id="gallery-teaser-heading"
              className="type-h2 font-semibold text-[var(--color-text)]"
            >
              Roofing inspiration
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)] max-w-[54ch]">
              Visual references showing how box-profile, Eurotile, and charcoal
              tile styles sit on East African homes.
            </p>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-accent)] whitespace-nowrap transition-colors"
          >
            <span>View gallery</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div
          data-reveal-stagger
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {galleryPreview.map((item) => (
            <Link
              key={item.id}
              to="/projects"
              className="spotlight-card group block rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden hover:border-[var(--color-border-strong)]"
            >
              <div className="relative z-[2] aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface-2)]">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                )}
              </div>
              <div className="relative z-[2] p-5">
                <p className="type-mono text-[var(--color-text-muted)]">
                  {item.category} · {item.profileRef}
                </p>
                <h3 className="mt-1.5 font-display font-semibold text-base text-[var(--color-text)]">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
      />
    </div>
  );
}
