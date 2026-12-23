import {test, expect} from '@playwright/test'
test ('Demo of Playwright Locators', async ({page})=> {
    await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder('Username').fill('standard_user')
    await page.getByPlaceholder('Password').fill('secret_sauce')
    await page.getByRole('button',{name:'Login'}).click()
    await expect(page.getByText('Products')).toBeVisible();
    await page.getByText('Sauce Labs Backpack').click();
    await page.getByText('Add to cart').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    //await page.pause()
})