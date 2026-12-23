import { test, expect } from "@playwright/test"
test("Single static dropdown Handling", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Register.html");
    await page.selectOption("#Skills", {
        value: "Android"
    })
        await page.pause()
        await page.selectOption("#Skills", {
        value: "Art Design"
    })
        await page.pause()
        await page.selectOption("#Skills", {
        index: 7
    })
    await page.close()
})