import { afterEach, beforeEach, vi } from 'vitest';
import type { PropsWithChildren } from 'react';
import { renderHook } from '@testing-library/react';
import { ThemeProvider } from './ThemeProvider';
import { useTheme } from './useTheme';
import type { Theme } from './ThemeContext';

export const STORAGE_KEY = 'mini-shop-theme';

export const setPreferredTheme = (isDark: boolean) => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: isDark,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
};

export const renderThemeHook = (initialTheme?: Theme) => {
  const wrapper = ({ children }: PropsWithChildren) => (
    <ThemeProvider initialTheme={initialTheme}>{children}</ThemeProvider>
  );

  return renderHook(() => useTheme(), { wrapper });
};

export const setupThemeTests = () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
    setPreferredTheme(false);
  });

  afterEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });
};
