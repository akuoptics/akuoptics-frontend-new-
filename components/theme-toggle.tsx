'use client';

import { Icon } from './icon';

type Theme = 'light' | 'dark';

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  // keep the phone browser bar in step with the page
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#040f24' : '#ffffff');
};

/**
 * The site is light by default, whatever the device's setting; the initial
 * theme is set by the inline script in app/layout.tsx. Icons and labels swap
 * with `dark:` classes, so this needs no React state and can't mismatch
 * during hydration.
 */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('aku-theme', next); // read by the script in app/layout.tsx
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`flex h-10 w-10 items-center justify-center rounded-full ${className}`}
    >
      <Icon name="moon" className="h-[18px] w-[18px] dark:hidden" />
      <Icon name="sun" className="hidden h-[18px] w-[18px] dark:block" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
