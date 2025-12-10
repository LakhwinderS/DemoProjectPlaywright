import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for Checkout Step One page.
 * ----------------------------------------
 * Handles:
 *  - First name
 *  - Last name
 *  - Postal code
 *  - Continue button
 */
export class CheckoutStepOnePage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
  }

  /**
   * Explicitly waits for the checkout step one page
   * by checking that first name field is visible.
   */
  async waitForPageLoaded(): Promise<void> {
    await expect(this.firstNameInput).toBeVisible();
  }

  /**
   * Fills checkout information using given values.
   */
  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.waitForPageLoaded();

    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Clicks the Continue button and waits for step two.
   */
  async clickContinue(): Promise<void> {
    await expect(this.continueButton).toBeEnabled();
    await this.continueButton.click();
    await this.page.waitForURL('**/checkout-step-two.html');
  }
}