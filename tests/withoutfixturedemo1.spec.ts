import { test, expect } from '@playwright/test';
// TEST CASE 1: Verify Product Page
test('Verify product page', async ({ page }) => {
  // Login steps
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Test validation
  await expect(page).toHaveURL(/inventory.html/);
});

// TEST CASE 2: Verify Product Count
test('Verify product count', async ({ page }) => {
    
  // Login steps repeated again
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Test validation
  const products = page.locator('.inventory_item');
  await expect(products).toHaveCount(6);
});

// TEST CASE 3: Verify Shopping Cart
test('Verify shopping cart', async ({ page }) => {

  // Login steps repeated again
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Test validation
  await page.locator('.btn_inventory').first().click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});