import { Download, Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  private readonly page: Page;

  // Locators
  private readonly confirmationHeading: Locator;
  private readonly generatePdfButton: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.confirmationHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.generatePdfButton = page.getByRole('button', { name: 'Generate PDF order' });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  /**
   * Checks whether the order confirmation is displayed.
   * @returns True when the confirmation heading is visible
   */
  async isOrderComplete(): Promise<boolean> {
    return this.confirmationHeading.isVisible();
  }

  /**
   * Generates and returns the order PDF download.
   * @returns The completed PDF download
   */
  async downloadOrderPdf(): Promise<Download> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.generatePdfButton.click(),
    ]);

    return download;
  }

  /**
   * Returns to the product inventory.
   */
  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
