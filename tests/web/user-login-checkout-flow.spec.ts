/**
 * Test Case: User login and checkout flow
 *
 * Tags: @master @sanity @regression @web @end-to-end
 *
 * Steps:
 * 1) Log in to Sauce Demo and verify the product inventory
 * 2) Add two products and verify the cart
 * 3) Complete checkout and verify the order total
 * 4) Finish the order, download its PDF, and return to the inventory
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { cartProducts, checkoutInformation, expectedOrderTotals } from '../../utils/sauceDemoTestData';

test('User login and checkout flow @master @sanity @regression @web @end-to-end', async ({
  loginPage,
  inventoryPage,
  cartPage,
  checkoutInformationPage,
  checkoutOverviewPage,
  checkoutCompletePage,
}) => {
  const username = process.env.SAUCEDEMO_USERNAME;
  const password = process.env.SAUCEDEMO_PASSWORD;

  if (!username || !password) {
    throw new Error('SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD must be set in .env');
  }

  await test.step('1) Log in and verify the product inventory', async () => {
    await loginPage.login(username, password);
    await expect(inventoryPage.isInventoryPageExists()).resolves.toBeTruthy();
  });

  await test.step('2) Add two products to the cart', async () => {
    await inventoryPage.addTwoProductsToCart();
    await inventoryPage.openCart();
  });

  await test.step('3) Verify cart products and continue to checkout', async () => {
    await expect(cartPage.getProductNames()).resolves.toEqual(cartProducts);
    await cartPage.checkout();
  });

  await test.step('4) Enter checkout information', async () => {
    await checkoutInformationPage.completeInformation(checkoutInformation);
  });

  await test.step('5) Verify the order overview and total amount', async () => {
    await expect(checkoutOverviewPage.getTotal(expectedOrderTotals.itemTotal)).toBeVisible();
    await expect(checkoutOverviewPage.getTotal(expectedOrderTotals.tax)).toBeVisible();
    await expect(checkoutOverviewPage.getTotal(expectedOrderTotals.total)).toBeVisible();
  });

  await test.step('6) Finish the order', async () => {
    await checkoutOverviewPage.finishOrder();
  });

  await test.step('7) Verify the order confirmation screen', async () => {
    await expect(checkoutCompletePage.isOrderComplete()).resolves.toBeTruthy();
  });

  await test.step('8) Download and verify the order PDF', async () => {
    const download = await checkoutCompletePage.downloadOrderPdf();
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
    await expect(download.failure()).resolves.toBeNull();
    await expect(download.path()).resolves.toBeTruthy();
  });

  await test.step('9) Return home and verify the product inventory', async () => {
    await checkoutCompletePage.backHome();
    await expect(inventoryPage.isInventoryPageExists()).resolves.toBeTruthy();
  });

  console.log('Sauce Demo login and checkout flow completed successfully.');
});
