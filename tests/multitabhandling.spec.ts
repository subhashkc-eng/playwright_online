import {test, expect} from '@playwright/test';
test('Multiple Tab Handling', async ({page}) => {
    await page.goto('https://demo.automationtesting.in/Windows.html');


    await page.locator('.analystic[href="#Multiple"]').click();
    const [multiTab] = await Promise.all([
        page.waitForEvent('popup'),
        await page.click('button[onclick="multiwindow()"]')
    ])
    await multiTab.waitForLoadState();
    const pages = multiTab.context().pages();
    await pages[1].locator('#email').fill('rag.muni@gmail.com');
    await multiTab.waitForTimeout(10000);
 
    await pages[2].locator('.DocSearch-Button-Placeholder').click(); 
    await pages[2].locator('#docsearch-input').fill('Locator Strategies' );
    await pages[2].waitForTimeout(10000);
    await pages[2].close();
})