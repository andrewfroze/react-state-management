import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CatalogPage extends BasePage {
  private get productLinks() {
    return this.page.getByRole('link');
  }

  private get purchaseButtons() {
    return this.page.getByRole('button', {
      name: /BUY NOW|PURCHASE/iu,
    });
  }

  async openProduct(title: string): Promise<void> {
    await this.productLinks.getByText(title, { exact: true }).click();
  }

  async addProductToCart(title: string): Promise<void> {
    const card = this.page.locator('article').filter({
      has: this.page.getByRole('link', { name: title }),
    });

    await card
      .getByRole('button', {
        name: /BUY NOW|PURCHASE/iu,
      })
      .click();
  }

  async expectProductVisible(title: string): Promise<void> {
    await expect(this.page.getByRole('link', { name: title })).toBeVisible();
  }
}
