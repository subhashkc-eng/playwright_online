import { test, expect } from '@playwright/test';
test('Frame Handling using page.FrameLocator()', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const frame1 = page.frameLocator('frame[src="frame_1.html"]');

    const textInput = frame1.locator('input[name="mytext1"]');
    await textInput.fill('Play wright - Frame Handling using frame');
    await page.pause();
    await expect(textInput).toHaveValue('Play wright - Frame Handling using frame');
});
