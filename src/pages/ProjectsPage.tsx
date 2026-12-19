import { useRef } from 'react';
import { CtaBand } from '../components/CtaBand';
import { Gallery } from '../components/Gallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';

export function ProjectsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useReveal(pageRef);

  usePageMeta({
    title: 'Roofing Gallery & Builds – Brian Agencies Kenya',
    description:
      'View Kenyan residential roofs, on-site tile installations, and sheet roll-forming photography across Eurotile, Roman, and corrugated styles.',
    image:
      '/assets/images/5a2d26b8859c865a2100ae1a62bc0afb37a30010fda96e977ecdd70284b724b8_13210b3f.webp',
  });

  return (
    <div ref={pageRef} className="pt-28 sm:pt-36">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <header data-reveal className="max-w-[740px] mb-10 sm:mb-12">
          <p className="type-mono text-[var(--color-text-muted)]">
            Gallery · Roofing inspiration examples
          </p>
          <h1 className="mt-3 type-h1 font-bold text-[var(--color-text)]">
            Roofing{' '}
            <span className="inline-block bg-[var(--color-text)] text-[var(--color-bg)] px-2.5 py-0.5 rounded-[var(--radius-sm)]">
              inspiration
            </span>{' '}
            across profiles.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--color-text-muted)] max-w-[60ch]">
            Browse completed roofs, active on-site installations, and sheet
            roll-forming photography showing how matte tile, stone-coated, and
            corrugated profiles look in practice.
          </p>
        </header>

        <section
          data-reveal
          aria-label="Filterable roofing inspiration gallery"
          className="pb-16 sm:pb-24"
        >
          <Gallery />
        </section>
      </div>

      <CtaBand />
    </div>
  );
}
