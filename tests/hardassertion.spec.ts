import { test, expect } from '@playwright/test';

test('Hard Assertion Demo', async ({ page }) => {

    await page.goto('https://playwright.dev/');

    // Assertion 1
    await expect(page).toHaveTitle('Wrong Title');
    console.log('Title validation completed');

    // Assertion 2
    await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
    console.log('Get Started link validation completed');

    // Assertion 3
    await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();
    console.log('Docs link validation completed');
});
//Hard assertion: If an assertion fails, Playwright stops executing the test at that point.