import { test, expect } from '@playwright/test';

// HOOK: Executes before every test
test.beforeEach(async ({ page }) => {

  // Login steps
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();
});

// TEST CASE 1: Verify Product Page
test('Verify product page', async ({ page }) => {

  await expect(page).toHaveURL(/inventory.html/);

});

// TEST CASE 2: Verify Product Count
test('Verify product count', async ({ page }) => {

  const products = page.locator('.inventory_item');

  await expect(products).toHaveCount(6);

});

// TEST CASE 3: Verify Shopping Cart
test('Verify shopping cart', async ({ page }) => {

  await page.locator('.btn_inventory').first().click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});

test.afterEach(async ({ page }) => {
  console.log('I have executed one test')
});

test.beforeAll(async ({ page }) => {
  console.log('Im before all executed for all tests just once')
});

test.afterAll(async ({ page }) => {
  console.log('Im after all executed for all tests just once')
});
