import { test, expect } from '@playwright/test';

// HOOK: Executes before every test
test.beforeEach(async ({ page }) => {
console.log('I have executed for each test case-Before')
});

test.afterEach(async ({ page }) => {
  console.log('I have executed for each test case-After')
});

test.beforeAll(async ({ page }) => {
  console.log('Im before all executed for all tests just once')
});

test.afterAll(async ({ page }) => {
  console.log('Im after all executed for all tests just once')
});

test('Hooks Demo-1', async ({ page }) => {
console.log('Im TEST BLOCK-1')

});

test('Hooks Demo2', async ({ page }) => {
console.log('Im TEST BLOCK-2')

});
//Im before each executed 
//I have executed for each test case - before
//Im test block-1
//I have executed for each test case-After
//Im after all executed for all tests just once
//Im test block-2

