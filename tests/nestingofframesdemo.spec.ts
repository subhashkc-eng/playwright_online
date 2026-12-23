import { test, expect } from '@playwright/test';
test.only('Nested Frame Handling', async ({ page }) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const frame3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3' });

    const childFrames = frame3?.childFrames();
    const radioButtonoption = childFrames[0].getByRole('radio', { name: 'I am a human' });
    await radioButtonoption.click({ force: true });

    const checkBoxOption = childFrames[0].getByRole('checkbox', { name: 'Form Autofilling' });
    await checkBoxOption.check({ force: true });

    await page.pause()
    //await page.waitForTimeout(5000);
    await page.close();
});