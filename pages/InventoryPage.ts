import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  private readonly page: Page;

  // Locators
  private readonly productsHeading: Locator;
  private readonly addBackpackButton: Locator;
  private readonly addBikeLightButton: Locator;
  private readonly cartButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.productsHeading = page.getByText('Products', { exact: true });
    this.addBackpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.addBikeLightButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
  }

  /**
   * Returns the products heading locator for page assertions.
   * @returns Locator for the products heading
   */
  getProductsHeading(): Locator {
    return this.productsHeading;
  }

  /**
   * Adds Sauce Labs Backpack and Sauce Labs Bike Light to the cart.
   */
  async addTwoProductsToCart(): Promise<void> {
    await this.addBackpackButton.click();
    await this.addBikeLightButton.click();
  }

  /**
   * Opens the shopping cart.
   */
  async openCart(): Promise<void> {
    await this.cartButton.click();
  }
}
