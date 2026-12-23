
import { test, expect } from "@playwright/test"
test("Confirmation Alert with Cancel button ", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", async (alert) => {
        const alertText = alert.message();
        expect(alertText).toEqual("I am a JS Confirm");
        await alert.dismiss();
        await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
    });
    await page.locator('button[onclick="jsConfirm()"]').click();
    await page.pause()
    await page.close()
});