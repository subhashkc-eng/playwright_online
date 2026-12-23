import { test, expect } from '@playwright/test';
test('Single Window Handling', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Windows.html');
    await page.locator('.analystic[href="#Seperate"]').click();

    const [newWindow] = await Promise.all([
        page.waitForEvent('popup'),
        await page.click('button[onclick="newwindow()"]')
    ])
    await newWindow.waitForLoadState();
    await newWindow.locator('.DocSearch-Button-Placeholder').click();
    await newWindow.locator('#docsearch-input').fill('Locator Strategies');
})