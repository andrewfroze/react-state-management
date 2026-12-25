import { describe, expect, it } from 'vitest';
import {
  renderThemeHook,
  setPreferredTheme,
  setupThemeTests,
  STORAGE_KEY,
} from './themeProvider.test-utils';

setupThemeTests();

describe('ThemeProvider initialization', () => {
  it('uses light theme by default', () => {
    const { result } = renderThemeHook();

    expect(result.current.isDark).toBe(false);
  });
  it('uses dark theme when system preference is dark', () => {
    setPreferredTheme(true);

    const { result } = renderThemeHook();

    expect(result.current.isDark).toBe(true);
  });
  it('uses light theme when system preference is light', () => {
    setPreferredTheme(false);

    const { result } = renderThemeHook();

    expect(result.current.isDark).toBe(false);
  });
  it.each([
    ['light', false],
    ['dark', true],
  ] as const)('restores %s theme from LocalStorage', (theme, isDark) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));

    const { result } = renderThemeHook();

    expect(result.current.isDark).toBe(isDark);
  });
  it('uses system preference when stored theme is invalid', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify('invalid'));
    setPreferredTheme(true);

    const { result } = renderThemeHook();

    expect(result.current.isDark).toBe(true);
  });
  it('uses initialTheme instead of stored and system themes', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify('light'));
    setPreferredTheme(false);

    const { result } = renderThemeHook('dark');

    expect(result.current.isDark).toBe(true);
  });
});
