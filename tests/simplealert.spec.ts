import { test, expect } from "@playwright/test";
test("Simple Alert Handling", async ({ page }) => {
    test.slow()
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", async (alert) => {
        const alertText = alert.message();
        expect(alertText).toEqual("I am a JS Alert");
        await alert.accept();
        await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");
    });
    await page.locator('button[onclick="jsAlert()"]').click();
    await page.close()
});