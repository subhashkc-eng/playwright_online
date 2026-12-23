// Step 2: Install Excel package
//npm install xlsx

import { test, expect } from '@playwright/test';
import * as XLSX from 'xlsx';

// Read Excel workbook
const workbook = XLSX.readFile('test-data/loginData.xlsx');

// Select worksheet
const worksheet = workbook.Sheets['Sheet1'];

if (!worksheet) {
  throw new Error('Sheet1 not found in Excel file');
}

// Convert Excel rows into JavaScript objects
const loginData = XLSX.utils.sheet_to_json(worksheet, {
  defval: ''
}) as {
  username: string;
  password: string;
  expectedResult: string;
  expectedMessage: string;
}[];

// Execute test for every Excel row
loginData.forEach((data, index) => {

  test(`Excel Login Test - TC0${index + 1}`, async ({ page }) => {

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