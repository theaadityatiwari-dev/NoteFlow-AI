import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { THEME_STORAGE_KEY, THEMES } from '../utils/Constant';

export const ThemeContext = createContext(undefined);

const getSystemTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? THEMES.DARK : THEMES.LIGHT;

const getStoredTheme = () => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored && Object.values(THEMES).includes(stored) ? stored : THEMES.AUTO;
};

const applyThemeToDocument = (theme) => {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  const resolved = theme === THEMES.AUTO ? getSystemTheme() : theme;
  root.style.colorScheme = resolved;
};

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getStoredTheme);
  const [resolvedTheme, setResolvedTheme] = useState(() =>
    theme === THEMES.AUTO ? getSystemTheme() : theme
  );

  const setTheme = useCallback((nextTheme) => {
    if (!Object.values(THEMES).includes(nextTheme)) return;
    setThemeState(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  }, []);

  const cycleTheme = useCallback(() => {
    const order = [THEMES.LIGHT, THEMES.DARK, THEMES.AUTO];
    const currentIndex = order.indexOf(theme);
    setTheme(order[(currentIndex + 1) % order.length]);
  }, [theme, setTheme]);

  // Apply whenever the chosen theme changes
  useEffect(() => {
    applyThemeToDocument(theme);
    setResolvedTheme(theme === THEMES.AUTO ? getSystemTheme() : theme);
  }, [theme]);

  // Track OS-level changes while in "auto" mode
  useEffect(() => {
    if (theme !== THEMES.AUTO) return undefined;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      applyThemeToDocument(THEMES.AUTO);
      setResolvedTheme(getSystemTheme());
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme, cycleTheme }),
    [theme, resolvedTheme, setTheme, cycleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}