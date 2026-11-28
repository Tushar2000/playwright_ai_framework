import { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  private readonly page: Page;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  /**
   * Returns the locator for a displayed order total.
   * @param label - Exact displayed total label
   * @returns Locator for the requested total
   */
  getTotal(label: string): Locator {
    return this.page.getByText(label, { exact: true });
  }

  /**
   * Submits the order.
   */
  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}
