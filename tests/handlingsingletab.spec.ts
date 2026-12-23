import {test, expect} from '@playwright/test';
test('Single Tab Handling', async ({page}) => {
    await page.goto('https://demo.automationtesting.in/Windows.html');
    const [newTabButton] = await Promise.all([
        page.waitForEvent('popup'),
        await page.click('button:has-text("click")')
    ])
    await newTabButton.waitForLoadState();
    await newTabButton.locator('.DocSearch-Button-Placeholder').click();
    await newTabButton.locator('#docsearch-input').fill('Locator Strategies' );
    await newTabButton.waitForTimeout(5000);
    await newTabButton.close();
})