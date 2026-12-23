import { test, expect } from '@playwright/test'
test('Demo of playwright locators', async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/tests/locatorsdemo.html');

    // 1. getByRole()
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('heading', {
        name: 'Playwright Locator Practice'
    }).isVisible();
    // 2. getByText()
    await expect(
        page.getByText('Welcome to Playwright Automation')
    ).toBeVisible();
    // 3. getByLabel()
    await page.getByLabel('Username').fill('Admin');
    await page.getByLabel('Password').fill('Admin123');
    // 4. getByPlaceholder()
    await page.getByPlaceholder('Enter your email')
        .fill('admin@gmail.com');
    // 5. getByAltText()
    await expect(
        page.getByAltText('Playwright Logo')
    ).toBeVisible();
    // 6. getByTitle()
    await page.getByTitle('Submit Registration').click();
    // 7. getByTestId()
    await page.getByTestId('register-button').click();
    await page.getByTestId('city-input').fill('Hyderabad');













})