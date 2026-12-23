import { test, expect } from '@playwright/test';

// Runs before every test case
test.beforeEach(async ({ page }) => {
    console.log("Before Each: Opening website");

    await page.goto('https://www.saucedemo.com/');
});

// Runs after every test case
test.afterEach(async ({ page }) => {
    console.log("After Each: Test completed");
});

// Runs only once before all test cases
test.beforeAll(async () => {
    console.log("Before All: Starting test execution");
});

// Runs only once after all test cases
test.afterAll(async () => {
    console.log("After All: Test execution completed");
});

// Test Case 1
test('Login with valid credentials', async ({ page }) => {

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory/);
});

// Test Case 2
test('Verify login button', async ({ page }) => {

    await expect(page.locator('#login-button')).toBeVisible();

});