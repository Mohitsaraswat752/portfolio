import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'theme';

function getSystemPrefersDark() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getStoredTheme() {
  if (typeof window === 'undefined') return null;
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

function applyTheme(isDark) {
  const root = document.documentElement;
  root.classList.toggle('dark', isDark);
  root.style.colorScheme = isDark ? 'dark' : 'light';
}

/**
 * Manages dark/light theme across the entire site.
 * - Uses saved localStorage preference when available.
 * - Falls back to OS prefers-color-scheme on first visit and stays in sync
 *   until the user makes an explicit choice.
 */
export function useTheme() {
  const [dark, setDark] = useState(() => {
    const stored = getStoredTheme();
    if (stored) return stored === 'dark';
    return getSystemPrefersDark();
  });

  useEffect(() => {
    applyTheme(dark);
  }, [dark]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event) => {
      if (getStoredTheme() === null) {
        setDark(event.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggle = useCallback(() => {
    setDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Storage may be unavailable in restricted browsing contexts.
      }
      return next;
    });
  }, []);

  return { dark, toggle };
}
