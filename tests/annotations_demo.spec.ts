import { test, expect } from '@playwright/test';
//Suppose the Firefox browser has a known issue with a particular feature. You don't want to execute that test in Firefox.
test('Skip annotation demo', async ({ page, browserName }) => {
    test.skip(
        browserName === 'firefox',
        'Skipping this test in Firefox'
    );
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
});

// A feature is currently broken, and we know the test will fail. We want Playwright to recognize that failure as expected.
test('Expected failure demo', async ({ page }) => {
    test.fail();
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle('Wrong Title');
});

//A functionality is incomplete, and the test script needs correction. We don't want to execute it until it is fixed.
test('Fixme annotation demo', async ({ page }) => {
    test.fixme();
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
});

//Suppose a particular test takes longer than normal because it performs a complex operation.
test('Slow annotation demo', async ({ page }) => {
    test.slow();
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
});
//You have 10 test cases, but currently you want to execute only one test for debugging.
/*test.only('Test 2 - Documentation page', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
});*/

test('Test 1 - Home page', async ({ page }) => {
    await page.goto('https://playwright.dev/');
});