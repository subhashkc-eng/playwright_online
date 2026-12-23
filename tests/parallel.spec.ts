import { test, expect } from '@playwright/test';

test('Test Case 1 - Google Title', async ({ page }) => {
    await page.goto('https://www.google.com');
    await expect(page).toHaveTitle(/Google/);
    console.log('Test Case 1 Completed');

});

test('Test Case 2 - Playwright Title', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
    console.log('Test Case 2 Completed');

});

test('Test Case 3 - Amazon Title', async ({ page }) => {
    await page.goto('https://www.amazon.in');
    await expect(page).toHaveTitle(/Amazon/);
    console.log('Test Case 3 Completed');

});

test('Test Case 4 - Microsoft Title', async ({ page }) => {
    await page.goto('https://www.microsoft.com');
    await expect(page).toHaveTitle(/Microsoft/);
    console.log('Test Case 4 Completed');
});