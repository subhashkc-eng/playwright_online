import { expect } from '@playwright/test';
import { test } from '../fixtures/saucedemofixture';

test('Verify product page', async ({ loggedInPage }) => {

    await expect(loggedInPage).toHaveURL(/inventory.html/);
    console.log('Product page verified');

});

test('Verify product count', async ({ loggedInPage }) => {

    const products = loggedInPage.locator('.inventory_item');
    await expect(products).toHaveCount(6);
    console.log('Six products displayed');

});

test('Verify shopping cart', async ({ loggedInPage }) => {

    await loggedInPage.locator('.btn_inventory').first().click();
    await expect(loggedInPage.locator('.shopping_cart_badge'))
        .toHaveText('1');
});