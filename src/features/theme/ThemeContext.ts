import { createContext } from 'react';
import wastelandMark from '@/shared/assets/wasteland-mark.svg';
import atomicMark from '@/shared/assets/atomic-mark.svg';
import wastelandCartMark from '@/shared/assets/wasteland-cart-mark.svg';
import shoppingBagMark from '@/shared/assets/shopping-bag-mark.svg';
import errorLight from '@/shared/assets/error-light.webp';
import errorDark from '@/shared/assets/error-dark.webp';
import notFoundLight from '@/shared/assets/404-light.webp';
import notFoundDark from '@/shared/assets/404-dark.webp';

export type Theme = 'light' | 'dark';

export type ThemeTextKey =
  | 'shopName'
  | 'tagline'
  | 'productIdPrefix'
  | 'purchaseLabel'
  | 'productStatus'
  | 'loadingTitle'
  | 'loadingMessage';

export type ThemeAssetKey = 'brandMark' | 'cartMark' | 'errorIllustration' | 'notFoundIllustration';

type ThemeText = Record<ThemeTextKey, string>;
type ThemeAssets = Record<ThemeAssetKey, string>;

export const themeText: Record<Theme, ThemeText> = {
  light: {
    shopName: 'ATOMIC SHOP',
    tagline: "TOMORROW'S TECHNOLOGY",
    productIdPrefix: 'PRODUCT',
    purchaseLabel: 'BUY NOW',
    productStatus: 'STATUS: IN STOCK',
    loadingTitle: 'PLEASE WAIT...',
    loadingMessage: 'Atomic reactor is running',
  },
  dark: {
    shopName: 'WASTELAND',
    tagline: 'VAULT TERMINAL // 2077',
    productIdPrefix: 'ITEM',
    purchaseLabel: 'PURCHASE',
    productStatus: 'STATUS: AVAILABLE',
    loadingTitle: 'LOADING',
    loadingMessage: 'PLEASE WAIT, VAULT DWELLER',
  },
};

export const themeAssets: Record<Theme, ThemeAssets> = {
  light: {
    brandMark: atomicMark,
    cartMark: shoppingBagMark,
    errorIllustration: errorLight,
    notFoundIllustration: notFoundLight,
  },
  dark: {
    brandMark: wastelandMark,
    cartMark: wastelandCartMark,
    errorIllustration: errorDark,
    notFoundIllustration: notFoundDark,
  },
};

export interface ThemeContextValue {
  isDark: boolean;
  toggleTheme: () => void;
  getThemeText: (key: ThemeTextKey) => string;
  getThemeAsset: (key: ThemeAssetKey) => string;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
