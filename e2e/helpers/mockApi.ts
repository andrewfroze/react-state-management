import type { Page } from '@playwright/test';
import { products } from '../data/products';

export const mockProductsApi = async (page: Page): Promise<void> => {
  await page.route('https://fakestoreapi.com/products**', async (route) => {
    const request = route.request();

    if (request.method() !== 'GET') {
      await route.continue();
      return;
    }

    const { pathname } = new URL(request.url());
    const productId = pathname.split('/').filter(Boolean).at(-1);

    if (!productId || productId === 'products') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(products),
      });
      return;
    }

    const product = products.find(({ id }) => id === Number(productId));

    if (!product) {
      await route.fulfill({
        status: 404,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Product not found' }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(product),
    });
  });
};
