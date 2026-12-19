import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — Brian Agencies',
    description: 'The requested page could not be found. Browse URSA Mabati roofing profiles or contact Brian Agencies in Kisumu.',
  });

  return (
    <section className="pt-36 pb-28 px-5 sm:px-8 max-w-[720px] mx-auto text-center">
      <p className="font-mono-label text-sm text-[var(--color-text-muted)]">404</p>
      <h1 className="mt-3 type-h1 font-bold text-[var(--color-text)]">
        This page could not be found.
      </h1>
      <p className="mt-4 text-base text-[var(--color-text-muted)]">
        The link may be outdated or mistyped. Head back to the home page, browse
        our roofing categories, or start a quotation enquiry.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] text-sm font-medium transition-colors"
        >
          Back to home
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-border-strong)] transition-colors"
        >
          Browse profiles
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center min-h-[46px] px-4 text-sm font-medium text-[var(--color-text)] underline underline-offset-4 decoration-[var(--color-accent)]"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}
