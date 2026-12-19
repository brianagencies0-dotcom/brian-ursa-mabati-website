import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProductCategory } from '../data/products';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { ProfileSchematic } from './ProfileSchematic';

interface ProductDetailModalProps {
  product: ProductCategory | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/72 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-[var(--radius-hero)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile overview"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-surface)]/85 border border-[var(--color-border)] text-[var(--color-text)] backdrop-blur-md hover:border-[var(--color-border-strong)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 bg-[var(--color-surface-2)] p-5 sm:p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-[var(--color-border)]">
                <div className="relative w-full aspect-[16/10] md:aspect-[4/3] rounded-[var(--radius-lg)] bg-white ring-1 ring-inset ring-black/[0.06] shadow-sm overflow-hidden flex items-center justify-center">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      width={1200}
                      height={750}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-3 sm:p-4"
                    />
                  ) : (
                    <ProfileSchematic
                      illustration={product.illustration}
                      accentHex={product.accentHex}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 inset-x-0 h-1"
                    style={{ backgroundColor: product.accentHex }}
                  />
                </div>
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
                <p className="type-mono text-[var(--color-text-muted)] pr-10">
                  {product.bestFor.join(' · ')}
                </p>

                <h2
                  id="product-modal-title"
                  className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[var(--color-text)]"
                >
                  {product.name}
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                  {product.description}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[var(--color-border)] pt-5 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="type-mono text-[var(--color-text-muted)]">Profile shape</dt>
                    <dd className="font-medium text-[var(--color-text)] sm:text-right">
                      {product.profileShape}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="type-mono text-[var(--color-text-muted)]">Appearance</dt>
                    <dd className="text-[var(--color-text)] sm:text-right max-w-[30ch]">
                      {product.appearance}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="type-mono text-[var(--color-text-muted)]">Typical use</dt>
                    <dd className="text-[var(--color-text)] sm:text-right max-w-[30ch]">
                      {product.typicalUse}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <dt className="type-mono text-[var(--color-text-muted)]">Finish note</dt>
                    <dd className="inline-flex items-center gap-2 text-[var(--color-text)]">
                      <span
                        aria-hidden="true"
                        className="w-3 h-3 rounded-[3px] border border-black/10"
                        style={{ backgroundColor: product.accentHex }}
                      />
                      <span>{product.accentLabel}</span>
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-xs text-[var(--color-text-muted)]">
                  Exact gauges, sheet lengths, colour availability, and current pricing are confirmed on your WhatsApp quotation.
                </p>

                <div className="mt-6 pt-5 border-t border-[var(--color-border)] flex flex-wrap items-center gap-3">
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.slug)}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] text-sm font-medium transition-colors"
                  >
                    <span>Request quotation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={buildGeneralWhatsAppUrl(
                      `Hello Brian Agencies, I would like current pricing and guidance for ${product.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-border-strong)] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
