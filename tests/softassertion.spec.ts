//Soft assertion: If an assertion fails, Playwright records the failure and continues executing the remaining test steps.
// The test is marked failed after the test finishes.

import { test, expect } from '@playwright/test';

test('Soft Assertion Demo', async ({ page }) => {

    await page.goto('https://playwright.dev/');

    // Soft Assertion 1
    await expect.soft(page).toHaveTitle('Wrong Title');
    console.log('Title validation completed');

    // Soft Assertion 2
    await expect.soft(page.getByRole('link', { name: 'Get started' })).toBeVisible();
    console.log('Get Started link validation completed');

    // Soft Assertion 3
    await expect.soft(page.getByRole('link', { name: 'Docs' })).toBeVisible();
    console.log('Docs link validation completed');

});