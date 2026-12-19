import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import type { ProductCategory } from '../data/products';
import { ProfileSchematic } from './ProfileSchematic';

interface ProductCardProps {
  product: ProductCategory;
  showCompare?: boolean;
  isCompared?: boolean;
  onToggleCompare?: (slug: string) => void;
  showDescription?: boolean;
  onInspect?: (product: ProductCategory) => void;
}

export function ProductCard({
  product,
  showCompare = false,
  isCompared = false,
  onToggleCompare,
  showDescription = false,
  onInspect,
}: ProductCardProps) {
  const quoteLink = `/contact?product=${encodeURIComponent(product.slug)}`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--mx', `${x}%`);
    event.currentTarget.style.setProperty('--my', `${y}%`);
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      className="spotlight-card group flex flex-col h-full rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden hover:border-[var(--color-border-strong)]"
    >
      {/* Visual stage — white studio plate keeps cutout silhouettes crisp in both light and dark modes */}
      <div className="relative z-[2] p-2.5 sm:p-3 bg-[var(--color-surface-2)] border-b border-[var(--color-border)]/70">
        {onInspect ? (
          <button
            type="button"
            onClick={() => onInspect(product)}
            aria-label={`Inspect ${product.name} details`}
            className="relative aspect-[16/10] w-full rounded-[calc(var(--radius-md)+2px)] bg-white ring-1 ring-inset ring-black/[0.06] overflow-hidden flex items-center justify-center text-left focus-visible:outline-offset-[-3px]"
          >
            {product.image ? (
              <img
                src={product.image}
                alt={product.imageAlt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain p-2 sm:p-3 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.05]">
                <ProfileSchematic
                  illustration={product.illustration}
                  accentHex={product.accentHex}
                />
              </div>
            )}
            <span
              aria-hidden="true"
              className="absolute bottom-0 inset-x-0 h-[3px]"
              style={{ backgroundColor: product.accentHex }}
            />
          </button>
        ) : (
          <div className="relative aspect-[16/10] w-full rounded-[calc(var(--radius-md)+2px)] bg-white ring-1 ring-inset ring-black/[0.06] overflow-hidden flex items-center justify-center">
            {product.image ? (
              <img
                src={product.image}
                alt={product.imageAlt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain p-2 sm:p-3 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            ) : (
              <ProfileSchematic
                illustration={product.illustration}
                accentHex={product.accentHex}
              />
            )}
            <span
              aria-hidden="true"
              className="absolute bottom-0 inset-x-0 h-[3px]"
              style={{ backgroundColor: product.accentHex }}
            />
          </div>
        )}
      </div>

      {/* Card content */}
      <div className="relative z-[2] flex flex-col flex-1 p-5 sm:p-6">
        <p className="type-mono text-[var(--color-text-muted)] truncate">
          {product.bestFor.join(' · ')}
        </p>

        <div className="mt-2 flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-[1.18rem] tracking-[-0.022em] text-[var(--color-text)]">
            {onInspect ? (
              <button
                type="button"
                onClick={() => onInspect(product)}
                className="text-left hover:text-[var(--color-accent)] transition-colors"
              >
                {product.name}
              </button>
            ) : (
              product.name
            )}
          </h3>
          {onInspect && (
            <button
              type="button"
              onClick={() => onInspect(product)}
              aria-label={`Quick view ${product.name}`}
              className="mt-0.5 shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-border-strong)] transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
          {showDescription ? product.description : product.tagline}
        </p>

        {showDescription && (
          <p className="mt-3 text-xs font-mono-label text-[var(--color-text-muted)]">
            {product.profileShape}
          </p>
        )}

        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border)]/80">
          <Link
            to={quoteLink}
            className="inline-flex items-center min-h-[40px] text-sm font-medium text-[var(--color-text)] underline underline-offset-4 decoration-[var(--color-accent)] hover:text-[var(--color-accent)] whitespace-nowrap transition-colors"
          >
            Request a quote
          </Link>

          {showCompare && onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(product.slug)}
              aria-pressed={isCompared}
              aria-label={
                isCompared
                  ? `Remove ${product.name} from comparison`
                  : `Add ${product.name} to comparison`
              }
              className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-[var(--radius-sm)] text-xs font-medium border whitespace-nowrap transition-colors ${
                isCompared
                  ? 'bg-[var(--color-accent)] text-[var(--color-accent-contrast)] border-[var(--color-accent)]'
                  : 'bg-transparent text-[var(--color-text-muted)] border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-border-strong)]'
              }`}
            >
              {isCompared && <Check className="w-3.5 h-3.5" />}
              <span>{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
