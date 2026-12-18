import { useEffect, useRef, useState } from 'react';
import styles from './ThemeToggle.module.css';

type Theme = 'light' | 'dark';
const storageKey = 'tinker-theme';

function savedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const preference = useRef(savedTheme());
  const fadeTimeout = useRef<number | undefined>(undefined);

  useEffect(() => () => {
    window.clearTimeout(fadeTimeout.current);
    delete document.documentElement.dataset.themeTransition;
  }, []);

  function applyTheme(next: Theme) {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',
      getComputedStyle(document.documentElement).getPropertyValue('--paper').trim());
    setTheme(next);
  }

  useEffect(() => {
    const systemTheme = matchMedia('(prefers-color-scheme: dark)');
    function followSystem() {
      if (!preference.current) applyTheme(systemTheme.matches ? 'dark' : 'light');
    }
    function syncPreference(event: StorageEvent) {
      if (event.key !== storageKey && event.key !== null) return;
      preference.current = savedTheme();
      applyTheme(preference.current ?? (systemTheme.matches ? 'dark' : 'light'));
    }
    applyTheme(preference.current ?? (systemTheme.matches ? 'dark' : 'light'));
    systemTheme.addEventListener('change', followSystem);
    window.addEventListener('storage', syncPreference);
    return () => {
      systemTheme.removeEventListener('change', followSystem);
      window.removeEventListener('storage', syncPreference);
    };
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    preference.current = next;
    try { localStorage.setItem(storageKey, next); } catch { /* The toggle still works without storage. */ }
    document.documentElement.dataset.themeTransition = '';
    window.clearTimeout(fadeTimeout.current);
    applyTheme(next);
    fadeTimeout.current = window.setTimeout(() => {
      delete document.documentElement.dataset.themeTransition;
    }, 200);
  }

  return <button
    type="button"
    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    className={styles.toggle}
    onClick={toggle}
  >
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {theme === 'dark' ? <>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </> : <path d="M20.5 13.1A8.5 8.5 0 0 1 10.9 3.5a8.5 8.5 0 1 0 9.6 9.6Z" />}
    </svg>
  </button>;
}
