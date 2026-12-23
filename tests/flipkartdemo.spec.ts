import { test, expect } from '@playwright/test'
test('Demo of flipkart open', async ({ page }) => {
    await page.goto('https://www.flipkart.com/')
    page.close()

})