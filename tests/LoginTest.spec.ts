import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login using Page Object Model', async ({ page }) => {

    // Create object for LoginPage
    const loginPage = new LoginPage(page);

    // Open application
    await page.goto('https://www.saucedemo.com/');

    // Call reusable login method
    await loginPage.login('standard_user', 'secret_sauce');
    //await loginPage.login('locked_out_user', 'secret_sauce');
    // Validate successful login
    await expect(page).toHaveURL(/inventory/);

    await expect(page.locator('.title'))
        .toHaveText('Products');

});