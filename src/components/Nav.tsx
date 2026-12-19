import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { NAV_LINKS, SITE } from '../data/site';
import type { Theme } from '../hooks/useTheme';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { KineticButton } from './KineticButton';
import { ScrollProgress } from './ScrollProgress';
import { ThemeToggle } from './ThemeToggle';

interface NavProps {
  theme: Theme;
  onSelectTheme: (theme: Theme) => void;
}

export function Nav({ theme, onSelectTheme }: NavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const whatsAppUrl = buildGeneralWhatsAppUrl();

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`relative mx-auto max-w-[1380px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8 rounded-full px-3.5 sm:px-5 xl:px-6 pointer-events-auto liquid-glass-nav transition-all duration-300 ${
          scrolled ? 'h-[54px] sm:h-[56px]' : 'h-14 sm:h-[62px]'
        }`}
      >
        {/* Zone 1: Company wordmark with pitched-roofline geometric mark */}
        <Link
          to="/"
          className="font-display font-bold text-[0.98rem] sm:text-[1.02rem] tracking-[-0.03em] text-[var(--color-text)] whitespace-nowrap shrink-0 flex items-center gap-2 sm:gap-2.5"
        >
          <svg
            width="18"
            height="14"
            viewBox="0 0 18 14"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[var(--color-accent)]"
          >
            <path
              d="M1.5 11.5L9 3L16.5 11.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5 11.5L9 7L13 11.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.55"
            />
          </svg>
          {SITE.name}
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 text-[13px] lg:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[var(--color-text)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[var(--color-accent)]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Theme switch + kinetic WhatsApp CTA (desktop) */}
        <div className="hidden md:flex items-center gap-2 lg:gap-2.5 shrink-0">
          <ThemeToggle theme={theme} onSelect={onSelectTheme} size="nav" />
          <KineticButton
            href={whatsAppUrl}
            external
            label="WhatsApp"
            icon={<MessageCircle className="w-4 h-4" />}
            className="h-9 px-3.5 lg:px-4 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] text-[13px] lg:text-sm font-medium shrink-0"
          />
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--color-text)] hover:bg-[var(--color-surface-2)] transition-colors"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Razor-thin scroll progress bar integrated inside glass pill bottom */}
        <ScrollProgress />
      </div>

      {/* Animated mobile slide-down drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden pointer-events-auto mx-auto max-w-[1320px] mt-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-xl shadow-[var(--shadow-nav)] p-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center min-h-[44px] px-3 rounded-[var(--radius-md)] text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--color-surface-2)] text-[var(--color-text)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-2)]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-text-muted)]">Appearance</span>
                <ThemeToggle theme={theme} onSelect={onSelectTheme} size="drawer" />
              </div>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] font-medium text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get a quotation on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
