'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'da-theme';

/** The theme in effect right now: an explicit choice on <html>, else the OS preference. */
function readCurrentTheme(): Theme {
  const chosen = document.documentElement.getAttribute('data-theme');
  if (chosen === 'light' || chosen === 'dark') return chosen;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Re-render when the data-theme attribute or the OS preference changes. */
function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener('change', onChange);
  };
}

function choose(next: Theme): void {
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Private mode or blocked storage: the choice still applies for this page view.
  }
}

/** Two-segment control: ink fill on the active segment, matching the rest of the system. */
export function ThemeToggle() {
  // Server snapshot is undefined so SSR and the first client render agree; the real value lands after hydration.
  const theme = useSyncExternalStore<Theme | undefined>(subscribe, readCurrentTheme, () => undefined);

  return (
    <div className="da-seg" role="group" aria-label="Color theme">
      <button type="button" onClick={() => choose('light')} aria-pressed={theme === 'light'} aria-label="Light theme" title="Light">
        <Sun className="h-3.5 w-3.5" />
      </button>
      <button type="button" onClick={() => choose('dark')} aria-pressed={theme === 'dark'} aria-label="Dark theme" title="Dark">
        <Moon className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
