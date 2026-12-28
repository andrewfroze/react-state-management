import { describe, expect, it } from 'vitest';
import { renderThemeHook, setupThemeTests } from './themeProvider.test-utils';
import {
  themeAssets,
  themeText,
  type Theme,
  type ThemeAssetKey,
  type ThemeTextKey,
} from './ThemeContext';

setupThemeTests();

const themes: Theme[] = ['light', 'dark'];

const textKeys: ThemeTextKey[] = [
  'shopName',
  'tagline',
  'productIdPrefix',
  'purchaseLabel',
  'productStatus',
  'loadingTitle',
  'loadingMessage',
];

const assetKeys: ThemeAssetKey[] = [
  'brandMark',
  'cartMark',
  'errorIllustration',
  'notFoundIllustration',
];

describe('ThemeProvider content', () => {
  describe('getThemeText', () => {
    it.each(themes)('returns correct text for %s theme', (theme) => {
      const { result } = renderThemeHook(theme);

      textKeys.forEach((key) => {
        expect(result.current.getThemeText(key)).toBe(themeText[theme][key]);
      });
    });
  });

  describe('getThemeAsset', () => {
    it.each(themes)('returns correct assets for %s theme', (theme) => {
      const { result } = renderThemeHook(theme);

      assetKeys.forEach((key) => {
        expect(result.current.getThemeAsset(key)).toBe(themeAssets[theme][key]);
      });
    });
  });
});
