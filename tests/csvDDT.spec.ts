//Step 2: Install CSV package
//npm install csv-parse
import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { parse } from 'csv-parse/sync';


// Read CSV file
const csvData = readFileSync(
  'test-data/loginData.csv',
  'utf-8'
);

// Convert CSV into array of objects
const loginData = parse(csvData, {
  columns: true,
  skip_empty_lines: true
});

// Execute test for each CSV row
loginData.forEach((data, index) => {
  test(`CSV Login Test - TC0${index + 1}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill(data.username);
    await page.locator('#password').fill(data.password);
    await page.locator('#login-button').click();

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