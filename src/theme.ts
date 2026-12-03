import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'marat-theme';
const THEMES: readonly Theme[] = ['light', 'dark', 'system'];
const listeners = new Set<() => void>();

// The <html data-theme> attribute is the source of truth. An inline script in the
// page sets it from localStorage before first paint; "system" is resolved in CSS,
// so OS changes apply without any JavaScript.
function readTheme(): Theme {
  const value = document.documentElement.dataset.theme as Theme | undefined;
  return value && THEMES.includes(value) ? value : 'system';
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage unavailable: the theme still switches for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => 'system');
}
