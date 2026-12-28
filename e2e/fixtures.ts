/* oxlint-disable react-hooks/rules-of-hooks -- Playwright fixture's use callback is not a React Hook */
import { test as base, expect } from '@playwright/test';

import { mockProductsApi } from './helpers/mockApi';

import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';

import { Header } from './components/Header';
import { CartPanel } from './components/CartPanel';

type Fixtures = {
  catalogPage: CatalogPage;
  productDetailsPage: ProductDetailsPage;
  header: Header;
  cartPanel: CartPanel;
};

export const test = base.extend<Fixtures>({
  page: async ({ page }, use) => {
    await mockProductsApi(page);
    await use(page);
  },

  catalogPage: async ({ page }, use) => {
    await use(new CatalogPage(page));
  },

  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },

  header: async ({ page }, use) => {
    await use(new Header(page));
  },

  cartPanel: async ({ page }, use) => {
    await use(new CartPanel(page));
  },
});

export { expect };
