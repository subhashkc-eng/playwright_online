import { test, expect } from "@playwright/test";
test("PromptAlert with Text Input - Ok button ", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog", async (alert) => {
        const alertText = alert.message();
        await alert.accept("playwright");
        await expect(page.locator("#result")).toHaveText("You entered: playwright");
    });
    await page.locator('button[onclick="jsPrompt()"]').click();
    await page.pause()
    await page.close()
});