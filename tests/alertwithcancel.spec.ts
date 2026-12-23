import { test, expect } from "@playwright/test";
test("PromptAlert with Text Input - Cancel button ", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.on("dialog", async (alert) => {
        const alertText = alert.message();
        await alert.dismiss();
        await expect(page.locator("#result")).toHaveText("You entered: null");
    });
    await page.locator('button[onclick="jsPrompt()"]').click();
    await page.pause()
    await page.close()
});