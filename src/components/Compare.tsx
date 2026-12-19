import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { ProductCategory } from '../data/products';
import { ProfileSchematic } from './ProfileSchematic';

interface CompareProps {
  selectedProducts: ProductCategory[];
  onRemove: (slug: string) => void;
  onClear: () => void;
}

export function Compare({ selectedProducts, onRemove, onClear }: CompareProps) {
  if (selectedProducts.length === 0) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-2)]/60 p-6 sm:p-8 text-center">
        <p className="font-display font-semibold text-base text-[var(--color-text)]">
          Compare up to three profiles side by side
        </p>
        <p className="mt-1.5 text-sm text-[var(--color-text-muted)] max-w-[46ch] mx-auto">
          Select Compare on any roofing card below to view profile shape,
          appearance, and typical uses together.
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Profile comparison"
      className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[var(--color-border)] bg-[var(--color-surface-2)]">
        <div>
          <h2 className="font-display font-semibold text-base sm:text-lg text-[var(--color-text)]">
            Side-by-side comparison ({selectedProducts.length}/3)
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
            Comparing appearance and common applications only. Request current pricing and gauge specs on WhatsApp.
          </p>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="min-h-[38px] px-3 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] underline underline-offset-4 transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--color-border)]">
              <th scope="col" className="w-[170px] p-4 sm:p-5 text-xs font-mono-label text-[var(--color-text-muted)] align-bottom">
                Profile
              </th>
              {selectedProducts.map((product) => (
                <th key={product.slug} scope="col" className="p-4 sm:p-5 align-top border-l border-[var(--color-border)]">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display font-semibold text-base text-[var(--color-text)]">
                      {product.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(product.slug)}
                      aria-label={`Remove ${product.name} from comparison`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-2)] transition-colors shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-3 relative h-[145px] w-full rounded-[var(--radius-md)] bg-white ring-1 ring-inset ring-black/[0.06] overflow-hidden flex items-center justify-center">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        width={600}
                        height={375}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-2.5"
                      />
                    ) : (
                      <ProfileSchematic
                        illustration={product.illustration}
                        accentHex={product.accentHex}
                        compact
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 inset-x-0 h-[2px]"
                      style={{ backgroundColor: product.accentHex }}
                    />
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--color-border)] text-sm">
            <tr>
              <th scope="row" className="p-4 sm:p-5 font-mono-label text-xs text-[var(--color-text-muted)]">
                Shape
              </th>
              {selectedProducts.map((product) => (
                <td key={product.slug} className="p-4 sm:p-5 text-[var(--color-text)] border-l border-[var(--color-border)]">
                  {product.profileShape}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-4 sm:p-5 font-mono-label text-xs text-[var(--color-text-muted)]">
                Appearance
              </th>
              {selectedProducts.map((product) => (
                <td key={product.slug} className="p-4 sm:p-5 text-[var(--color-text-muted)] leading-relaxed border-l border-[var(--color-border)]">
                  {product.appearance}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-4 sm:p-5 font-mono-label text-xs text-[var(--color-text-muted)]">
                Typical use
              </th>
              {selectedProducts.map((product) => (
                <td key={product.slug} className="p-4 sm:p-5 text-[var(--color-text-muted)] leading-relaxed border-l border-[var(--color-border)]">
                  {product.typicalUse}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-4 sm:p-5 font-mono-label text-xs text-[var(--color-text-muted)]">
                Best suited for
              </th>
              {selectedProducts.map((product) => (
                <td key={product.slug} className="p-4 sm:p-5 text-[var(--color-text)] border-l border-[var(--color-border)]">
                  {product.bestFor.join(' · ')}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-4 sm:p-5 font-mono-label text-xs text-[var(--color-text-muted)]">
                Pricing
              </th>
              {selectedProducts.map((product) => (
                <td key={product.slug} className="p-4 sm:p-5 border-l border-[var(--color-border)]">
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.slug)}`}
                    className="inline-flex items-center min-h-[38px] text-sm font-medium text-[var(--color-text)] underline underline-offset-4 decoration-[var(--color-accent)] hover:text-[var(--color-accent)] whitespace-nowrap"
                  >
                    Request current pricing
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
