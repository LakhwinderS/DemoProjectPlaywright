import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for Checkout Complete page.
 * ----------------------------------------
 * Handles:
 *  - Confirmation message
 *  - Back Home button (if needed)
 */
export class CheckoutCompletePage {
  readonly page: Page;
  readonly completeHeader: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.completeHeader = page.locator('.complete-header');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  /**
   * Explicitly waits for the complete page to be visible.
   */
  async waitForPageLoaded(): Promise<void> {
    await expect(this.completeHeader).toBeVisible();
  }

  /**
   * Returns the order completion header text.
   */
  async getCompletionMessage(): Promise<string | null> {
    await this.waitForPageLoaded();
    return this.completeHeader.textContent();
  }
}