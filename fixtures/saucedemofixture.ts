import { test as base, expect, type Page } from '@playwright/test';

type MFixtures_1 = {
    loggedInPage: Page
}

// Create our own fixture
export const test = base.extend<MFixtures_1>({

  loggedInPage: async ({ page }, use) => {

    // SETUP: Login before test
    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name')
      .fill('standard_user');

    await page.locator('#password')
      .fill('secret_sauce');

    await page.locator('#login-button').click();

    // Give the logged-in page to the test
    await use(page);

    // TEARDOWN: Runs after test
    console.log('Test completed');
  }

});
export { expect };