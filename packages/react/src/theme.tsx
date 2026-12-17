import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { NeoTheme } from '@neoui/tokens';
import { IconButton, type ButtonProps } from './Button.js';
import { MoonIcon, SunIcon } from './icons.js';

/** Theme preference chosen by the application. */
export type NeoThemePreference = NeoTheme | 'system';

export type ThemeContextValue = {
  theme: NeoThemePreference;
  resolved: NeoTheme;
  setTheme: (theme: NeoThemePreference) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function prefersDark(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );
}

function resolveTheme(theme: NeoThemePreference, systemDark: boolean): NeoTheme {
  return theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
}

function applyTheme(theme: NeoTheme) {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme;
  }
}

/**
 * Applies the application-selected theme to `data-theme` on the document root
 * and resolves `system` against `prefers-color-scheme`. State and persistence
 * stay in the application.
 */
export function ThemeProvider({
  theme,
  onThemeChange,
  children,
}: {
  theme: NeoThemePreference;
  /** Called when a control requests another preference; the application owns the state. */
  onThemeChange?: (theme: NeoThemePreference) => void;
  children: ReactNode;
}) {
  const [systemDark, setSystemDark] = useState<boolean>(prefersDark);
  const resolved = resolveTheme(theme, systemDark);

  useEffect(() => {
    applyTheme(resolved);
  }, [resolved]);

  useEffect(() => {
    if (
      theme !== 'system' ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystemDark(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [theme]);

  const setTheme = useCallback(
    (next: NeoThemePreference) => {
      onThemeChange?.(next);
    },
    [onThemeChange],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolved, setTheme }),
    [theme, resolved, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside ThemeProvider');
  return value;
}

export type ThemeToggleProps = {
  /** Accessible label when the resolved theme is dark and the action switches to light. */
  labelToLight: string;
  /** Accessible label when the resolved theme is light and the action switches to dark. */
  labelToDark: string;
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  className?: string;
  /** Called with the explicit theme requested by the toggle. */
  onThemeChange?: (theme: NeoTheme) => void;
};

/** Icon-only control that requests the opposite explicit light or dark theme. */
export function ThemeToggle({
  labelToLight,
  labelToDark,
  size = 'md',
  variant = 'tertiary',
  className,
  onThemeChange,
}: ThemeToggleProps) {
  const { resolved, setTheme } = useTheme();
  const dark = resolved === 'dark';
  const next: NeoTheme = dark ? 'light' : 'dark';

  return (
    <IconButton
      label={dark ? labelToLight : labelToDark}
      size={size}
      variant={variant}
      className={className}
      onClick={() => {
        setTheme(next);
        onThemeChange?.(next);
      }}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  );
}
