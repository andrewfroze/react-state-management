import { test, expect } from './fixtures';
import { products } from './data/products';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.

test('adds a product to the cart', async ({ catalogPage, header, cartPanel }) => {
  const product = products[0];

  await catalogPage.goto();

  await catalogPage.expectProductVisible(product.title);
  await catalogPage.addProductToCart(product.title);

  await header.expectCartCount(1);

  await header.openCart();

  await cartPanel.expectVisible();
  await cartPanel.expectProductCount(1);
  await cartPanel.expectProduct(product.title);
  await cartPanel.expectQuantity(product.title, 1);
});

test('changes product quantity in the cart', async ({ catalogPage, header, cartPanel }) => {
  const product = products[0];

  await catalogPage.goto();
  await catalogPage.addProductToCart(product.title);
  await header.openCart();

  await cartPanel.increaseQuantity(product.title);

  await cartPanel.expectQuantity(product.title, 2);

  await cartPanel.increaseQuantity(product.title);

  await cartPanel.expectQuantity(product.title, 3);

  await cartPanel.decreaseQuantity(product.title);

  await cartPanel.expectQuantity(product.title, 2);
  await cartPanel.expectTotalPrice(product.price * 2);
});

test('preserves cart contents when navigating between pages', async ({
  catalogPage,
  productDetailsPage,
  header,
  cartPanel,
}) => {
  const product = products[0];

  await catalogPage.goto();
  await catalogPage.addProductToCart(product.title);
  await header.expectCartCount(1);

  await catalogPage.openProduct(product.title);

  await productDetailsPage.expectProductTitle(product.title);

  await header.expectCartCount(1);

  await header.openCart();

  await cartPanel.expectVisible();
  await cartPanel.expectProduct(product.title);
  await cartPanel.expectQuantity(product.title, 1);
});

test('toggles between light and dark themes', async ({ header, page, catalogPage }) => {
  await catalogPage.goto();
  await header.expectLightTheme();

  await header.toggleTheme();
  await header.expectDarkTheme();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await header.toggleTheme();
  await header.expectLightTheme();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
