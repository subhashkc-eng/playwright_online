import { test } from '@playwright/test';

// Runs once before all test cases
test.beforeAll(async () => {
    console.log("Before All - Starting Tests");
});

// Runs before every test case
test.beforeEach(async () => {
    console.log("Before Each - Preparing Test");
});

// Runs after every test case
test.afterEach(async () => {
    console.log("After Each - Cleaning Test");
});

// Runs once after all test cases
test.afterAll(async () => {
    console.log("After All - Ending Tests");
});

// Test Case 1
test('Test Case 1', async () => {
    console.log("Executing Test Case 1");
});

// Test Case 2
test('Test Case 2', async () => {
    console.log("Executing Test Case 2");
});

// Test Case 3
test('Test Case 3', async () => {
    console.log("Executing Test Case 3");
});