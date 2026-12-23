import { test, expect } from '@playwright/test';
import loginData from '../test-data/loginData.json';

// Execute the same test for every JSON data set
loginData.forEach((data, index) => {

  test(`JSON Login Test - TC0${index + 1}`, async ({ page }) => {

    // Open SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Enter test data
    await page.locator('#user-name').fill(data.username);
    await page.locator('#password').fill(data.password);

    // Click Login
    await page.locator('#login-button').click();

    // Verify expected result
    if (data.expectedResult === 'success') {
      await expect(page).toHaveURL(/inventory.html/);
      console.log('Login Successful');

    } else {
      await expect(page.locator('[data-test="error"]'))
        .toHaveText(data.expectedMessage);
      console.log('Login Failed as Expected');
    }

  });

});