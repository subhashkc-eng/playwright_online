import { test, expect } from "@playwright/test"
test("Multy static dropdown Handling", async ({ page }) => {
    await page.goto("https://www.testmuai.com/selenium-playground/select-dropdown-demo/");
    await page.selectOption("#multi-select", [
        { value: "California" },
        { label: "Florida" },
        { index: 3 }
    ])
    await page.pause()
    await page.close()
})