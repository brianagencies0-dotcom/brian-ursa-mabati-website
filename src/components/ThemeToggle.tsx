import { Moon, Sun } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onSelect: (theme: Theme) => void;
  size?: 'nav' | 'drawer';
}

export function ThemeToggle({ theme, onSelect, size = 'nav' }: ThemeToggleProps) {
  const isNav = size === 'nav';

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] p-0.5 ${
        isNav ? 'h-9' : 'h-11'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect('light')}
        aria-label="Use light theme"
        aria-pressed={theme === 'light'}
        className={`inline-flex items-center justify-center rounded-full transition-colors duration-150 ${
          isNav ? 'w-8 h-8' : 'px-3.5 h-10 gap-1.5 text-sm font-medium'
        } ${
          theme === 'light'
            ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm'
            : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
        }`}
      >
        <Sun className="w-4 h-4 shrink-0" />
        {!isNav && <span>Light</span>}
      </button>
      <button
        type="button"
        onClick={() => onSelect('dark')}
        aria-label="Use dark theme"
        aria-pressed={theme === 'dark'}
        className={`inline-flex items-center justify-center rounded-full transition-colors duration-150 ${
          isNav ? 'w-8 h-8' : 'px-3.5 h-10 gap-1.5 text-sm font-medium'
        } ${
          theme === 'dark'
            ? 'bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm'
            : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
        }`}
      >
        <Moon className="w-4 h-4 shrink-0" />
        {!isNav && <span>Dark</span>}
      </button>
    </div>
  );
}
