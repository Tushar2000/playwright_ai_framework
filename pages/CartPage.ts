import { Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly productNames: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.productNames = page.getByRole('button', { name: /^View details for / });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  /**
   * Returns visible product names in the cart.
   * @returns Product names in display order
   */
  async getProductNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  /**
   * Opens the checkout information form.
   */
  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
