import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ThemeContext,
  themeAssets,
  themeText,
  type Theme,
  type ThemeAssetKey,
  type ThemeTextKey,
} from './ThemeContext';

const STORAGE_KEY = 'mini-shop-theme';

interface ThemeProviderProps {
  children: ReactNode;
}

const getPreferredTheme = (): Theme => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

const getInitialTheme = (): Theme => {
  const storedTheme = localStorage.getItem(STORAGE_KEY) as Theme | null;

  return storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : getPreferredTheme();
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const getThemeText = useCallback((key: ThemeTextKey) => themeText[theme][key], [theme]);
  const getThemeAsset = useCallback((key: ThemeAssetKey) => themeAssets[theme][key], [theme]);

  const contextValue = useMemo(
    () => ({ isDark: theme === 'dark', toggleTheme, getThemeText, getThemeAsset }),
    [theme, toggleTheme, getThemeText, getThemeAsset],
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};
