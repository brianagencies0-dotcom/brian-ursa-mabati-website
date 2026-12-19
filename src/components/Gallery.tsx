import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/gallery';
import { ProfileSchematic } from './ProfileSchematic';

const FILTERS: GalleryCategory[] = ['All', 'Residential', 'Commercial'];

export function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visibleItems.length]);

  const handleFilterChange = (next: GalleryCategory) => {
    setFilter(next);
    setActiveIndex(null);
  };

  return (
    <div>
      {/* Segmented filter control with smooth layoutId morph */}
      <div
        role="group"
        aria-label="Filter roofing inspiration by building type"
        className="inline-flex items-center p-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] mb-8"
      >
        {FILTERS.map((option) => {
          const isActive = filter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleFilterChange(option)}
              aria-pressed={isActive}
              className={`relative px-4 sm:px-5 min-h-[40px] rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'text-[var(--color-text)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-filter-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)]/70 shadow-sm"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Inspiration grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, idx) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="group flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open larger view of ${item.title}`}
                className="relative aspect-[16/10] w-full bg-[var(--color-surface-2)] corrugation-stage overflow-hidden flex items-center justify-center text-left focus-visible:outline-offset-[-2px]"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  item.illustration && (
                    <ProfileSchematic
                      illustration={item.illustration}
                      accentHex={item.accentHex}
                    />
                  )
                )}
              </button>

              <div className="p-5 flex-1 flex flex-col">
                <p className="type-mono text-[var(--color-text-muted)]">
                  {item.category} · {item.profileRef}
                </p>
                <h3 className="mt-1.5 font-display font-semibold text-lg text-[var(--color-text)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {item.note}
                </p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Keyboard-accessible Lightbox Dialog */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/10] bg-[var(--color-surface-2)] corrugation-stage flex items-center justify-center">
                {activeItem.image ? (
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt}
                    width={1200}
                    height={750}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  activeItem.illustration && (
                    <ProfileSchematic
                      illustration={activeItem.illustration}
                      accentHex={activeItem.accentHex}
                    />
                  )
                )}

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/65 text-white hover:bg-black/85 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/65 text-white hover:bg-black/85 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % visibleItems.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/65 text-white hover:bg-black/85 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="type-mono text-[var(--color-text-muted)]">
                    {activeItem.category} · {activeItem.profileRef} · {activeIndex + 1} of {visibleItems.length}
                  </p>
                  <h3 className="mt-1 font-display font-semibold text-lg text-[var(--color-text)]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {activeItem.note}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
