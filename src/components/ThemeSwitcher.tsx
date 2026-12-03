import type { ReactNode } from 'react';
import { setTheme, useTheme, type Theme } from '../theme';

const CREAM = '#f4f0e9';
const CHARCOAL = '#222421';
const RING = '#96958e';

const outline = <circle cx="8" cy="8" r="7" fill="none" stroke={RING} strokeWidth=".8" />;

const options: { theme: Theme; label: string; swatch: ReactNode }[] = [
  { theme: 'light', label: 'Light', swatch: <circle cx="8" cy="8" r="7" fill={CREAM} /> },
  { theme: 'dark', label: 'Dark', swatch: <circle cx="8" cy="8" r="7" fill={CHARCOAL} /> },
  {
    theme: 'system',
    label: 'System',
    swatch: (
      <>
        <circle cx="8" cy="8" r="7" fill={CREAM} />
        <path d="M8 1 A7 7 0 0 1 8 15 Z" fill={CHARCOAL} />
      </>
    ),
  },
];

export function ThemeSwitcher() {
  const current = useTheme();

  return (
    <div className="themes" role="group" aria-label="Color theme">
      {options.map(({ theme, label, swatch }) => (
        <button
          key={theme}
          type="button"
          title={label}
          aria-label={`${label} theme`}
          aria-pressed={current === theme}
          onClick={() => setTheme(theme)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {swatch}
            {outline}
          </svg>
        </button>
      ))}
    </div>
  );
}
