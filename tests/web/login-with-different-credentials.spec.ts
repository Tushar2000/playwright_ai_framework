/**
 * Test Case: Login with valid and invalid Sauce Demo credentials
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the login page
 * 2) Submit the selected credentials
 * 3) Verify inventory access or the login error
 */

import { test, expect } from '../../fixtures/pageFixtures';

const username = process.env.SAUCEDEMO_USERNAME;
const password = process.env.SAUCEDEMO_PASSWORD;
const expectedLoginError = 'Epic sadface: Username and password do not match any user in this service';

if (!username || !password) {
  throw new Error('SAUCEDEMO_USERNAME and SAUCEDEMO_PASSWORD must be set in .env');
}

test('Login with correct credentials @master @sanity @regression @web', async ({
  page,
  loginPage,
  inventoryPage,
}) => {
  await test.step('1) Open the application login page', async () => {
    await expect(loginPage.getLoginForm()).toBeVisible();
  });

  await test.step('2) Log in with valid credentials', async () => {
    await loginPage.login(username, password);
  });

  await test.step('3) Verify the product inventory homepage', async () => {
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.getProductsHeading()).toBeVisible();
  });

  console.log('Valid Sauce Demo login completed successfully.');
});

const invalidCredentials = [
  {
    description: 'incorrect username and incorrect password',
    username: `${username}123`,
    password: `${password}123`,
  },
  {
    description: 'correct username and incorrect password',
    username,
    password: `${password}123`,
  },
  {
    description: 'incorrect username and correct password',
    username: `${username}123`,
    password,
  },
];

for (const credentials of invalidCredentials) {
  test(`Login with ${credentials.description} @master @regression @web`, async ({
    page,
    loginPage,
  }) => {
    await test.step('1) Open the application login page', async () => {
      await expect(loginPage.getLoginForm()).toBeVisible();
    });

    await test.step('2) Submit invalid credentials', async () => {
      await loginPage.login(credentials.username, credentials.password);
    });

    await test.step('3) Verify the login page and error message', async () => {
      await expect(page).toHaveURL(process.env.WEB_APP_URL!);
      await expect(loginPage.getLoginForm()).toBeVisible();
      await expect(loginPage.getLoginError()).toHaveText(expectedLoginError);
    });
  });
}
