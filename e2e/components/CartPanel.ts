import { expect, type Locator, type Page } from '@playwright/test';

export class CartPanel {
  private readonly panel: Locator;

  constructor(private readonly page: Page) {
    this.panel = page.getByRole('region', { name: 'Shopping Cart' });
  }

  private get items(): Locator {
    return this.panel.getByRole('listitem');
  }

  private getItem(title: string): Locator {
    return this.items.filter({
      has: this.page.getByRole('img', { name: title, exact: true }),
    });
  }

  async expectVisible(): Promise<void> {
    await expect(this.panel).toBeVisible();
  }

  async expectProductCount(count: number): Promise<void> {
    await expect(this.items).toHaveCount(count);
  }

  async expectProduct(title: string): Promise<void> {
    await expect(this.getItem(title)).toBeVisible();
  }

  async increaseQuantity(title: string): Promise<void> {
    await this.getItem(title).getByRole('button', { name: 'Increase quantity' }).click();
  }

  async decreaseQuantity(title: string): Promise<void> {
    await this.getItem(title).getByRole('button', { name: 'Decrease quantity' }).click();
  }

  async expectQuantity(title: string, quantity: number): Promise<void> {
    await expect(this.getItem(title).getByText(String(quantity), { exact: true })).toBeVisible();
  }

  async removeProduct(title: string): Promise<void> {
    await this.getItem(title)
      .getByRole('button', { name: `Remove ${title} from cart` })
      .click();
  }

  async expectTotalPrice(price: number): Promise<void> {
    await expect(this.panel.getByLabel('Total Price')).toHaveText(`$${price.toFixed(2)}`);
  }

  async clear(): Promise<void> {
    await this.panel.getByRole('button', { name: 'Clear Cart' }).click();
  }

  async close(): Promise<void> {
    await this.panel.getByRole('button', { name: 'Close cart' }).click();
  }
}
