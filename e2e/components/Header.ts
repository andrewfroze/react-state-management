import { expect, type Page } from '@playwright/test';
import { CartPanel } from './CartPanel';

export class Header {
  private readonly themeSwitch;
  private readonly cartButton;

  constructor(private readonly page: Page) {
    this.themeSwitch = page.getByRole('switch', {
      name: 'Dark theme',
    });

    this.cartButton = page.getByRole('button', {
      name: /^Cart, \d+ items?$/u,
    });
  }

  async toggleTheme(): Promise<void> {
    await this.themeSwitch.click();
  }

  async expectDarkTheme(): Promise<void> {
    await expect(this.themeSwitch).toBeChecked();
  }

  async expectLightTheme(): Promise<void> {
    await expect(this.themeSwitch).not.toBeChecked();
  }

  async openCart(): Promise<CartPanel> {
    await this.cartButton.click();

    return new CartPanel(this.page);
  }

  async expectCartCount(count: number): Promise<void> {
    await expect(this.cartButton).toHaveAccessibleName(
      `Cart, ${count} ${count === 1 ? 'item' : 'items'}`,
    );
  }
}
