import { expect } from '@playwright/test';
import { createBdd, test } from 'playwright-bdd';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import productsData from '../data/productData.json';

export { test };

const { Given, When, Then } = createBdd(test);

/**
 * Reusable step:
 * Ensures multiple products from JSON are added to the cart.
 * Used in cart.feature and checkout.feature Background.
 */

Given('I have added multiple products to the cart', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);

  //await inventoryPage.waitForPageLoaded();

  for (const product of productsData.productsToAdd) {
    await inventoryPage.addProductToCart(product.addToCartSelector);
  }

  const expectedCount = productsData.productsToAdd.length;
  const actualCount = await inventoryPage.getCartBadgeCount();
  await expect(actualCount).toBe(expectedCount);
});

/**
 * When I add multiple products to the cart
 * (for cart.feature scenario itself)
 */
When('I add multiple products to the cart', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);

  //await inventoryPage.waitForPageLoaded();

  for (const product of productsData.productsToAdd) {
    await inventoryPage.addProductToCart(product.addToCartSelector);
  }
});

/**
 * Then I should see the same products in the cart
 */
Then('I should see the same products in the cart', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await inventoryPage.goToCart();

  const expectedProductNames = productsData.productsToAdd.map(
    (p) => p.name
  );
  const actualProductNames = await cartPage.getCartItemNames();

  await expect(actualProductNames).toEqual(expectedProductNames);
});

/**
 * And the cart badge should show the correct item count
 */
Then(
  'the cart badge should show the correct item count',
  async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    const expectedCount = productsData.productsToAdd.length;
    const actualCount = await inventoryPage.getCartBadgeCount();

    await expect(actualCount).toBe(expectedCount);
  }
);