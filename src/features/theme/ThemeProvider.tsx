import { useCallback, useEffect, useMemo, type ReactNode } from 'react';
import {
  ThemeContext,
  themeAssets,
  themeText,
  type Theme,
  type ThemeAssetKey,
  type ThemeTextKey,
} from './ThemeContext';
import useLocalStorage from '@/features/hooks/useLocalStorage.ts';

const STORAGE_KEY = 'mini-shop-theme';

interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: Theme;
}

const getPreferredTheme = (): Theme => {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }

  return 'light';
};

const getInitialTheme = (): Theme => {
  const storedTheme = localStorage.getItem(STORAGE_KEY) as Theme | null;

  return storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : getPreferredTheme();
};

export const ThemeProvider = ({ children, initialTheme }: ThemeProviderProps) => {
  const [theme, setTheme] = useLocalStorage(
    STORAGE_KEY,
    initialTheme ?? getInitialTheme(),
    (value): value is Theme => value === 'light' || value === 'dark',
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, [setTheme]);

  const getThemeText = useCallback((key: ThemeTextKey) => themeText[theme][key], [theme]);
  const getThemeAsset = useCallback((key: ThemeAssetKey) => themeAssets[theme][key], [theme]);

  const contextValue = useMemo(
    () => ({ isDark: theme === 'dark', toggleTheme, getThemeText, getThemeAsset }),
    [theme, toggleTheme, getThemeText, getThemeAsset],
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};
