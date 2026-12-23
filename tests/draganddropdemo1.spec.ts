import { test, expect } from '@playwright/test';
test('Drag and Drop Handling', async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/');
    await page.getByText('Extra Components').click();
    await page.getByText('Drag & Drop').click();

    await page.getByText(' Clean my room ').dragTo(page.locator('#drop-list'));
    await page.pause();
    await page.close()
})