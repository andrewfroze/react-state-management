import { describe, expect, it } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useTheme } from './useTheme';
import { setupThemeTests } from './themeProvider.test-utils';

setupThemeTests();

describe('useTheme', () => {
  it('throws an error when used outside ThemeProvider', () => {
    expect(() => renderHook(() => useTheme())).toThrow(
      'useTheme must be used within ThemeProvider',
    );
  });
});
