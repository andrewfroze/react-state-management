import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailsPage extends BasePage {
  private get purchaseButton() {
    return this.page.getByRole('button', {
      name: /BUY NOW|PURCHASE/iu,
    });
  }

  async addToCart(): Promise<void> {
    await this.purchaseButton.click();
  }

  async expectProductTitle(title: string): Promise<void> {
    await expect(
      this.page.getByRole('heading', {
        name: title,
        level: 2,
      }),
    ).toBeVisible();
  }

  async expectProductDescription(description: string): Promise<void> {
    await expect(this.page.getByText(description, { exact: true })).toBeVisible();
  }
}
