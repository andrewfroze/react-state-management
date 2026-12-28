import { describe, expect, it } from 'vitest';
import { act } from '@testing-library/react';
import { renderThemeHook, setupThemeTests } from './themeProvider.test-utils';

setupThemeTests();

describe('ThemeProvider behavior', () => {
  it('toggles light theme to dark theme', () => {
    const { result } = renderThemeHook('light');

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.isDark).toBe(true);
  });

  it('toggles dark theme to light theme', () => {
    const { result } = renderThemeHook('dark');

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.isDark).toBe(false);
  });

  it('updates document theme when theme changes', () => {
    const { result } = renderThemeHook('light');

    expect(document.documentElement.dataset.theme).toBe('light');

    act(() => {
      result.current.toggleTheme();
    });

    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('persists theme changes to LocalStorage', () => {
    const { result } = renderThemeHook('light');

    act(() => {
      result.current.toggleTheme();
    });

    expect(localStorage.getItem('mini-shop-theme')).toBe(JSON.stringify('dark'));
  });
});
