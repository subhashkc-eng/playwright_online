import {test, expect} from '@playwright/test';

test('Frame Handling using page.Frame()', async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');
    const allFrames = page.frames();    
    console.log("Total number of frames in the page: " + allFrames.length);

    const frame1 = page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1'});
    //const frame1 = page.frame({url: /\/frame_1$/});
    if (!frame1) {
        throw new Error('Could not find frame_1.html');
    }
    const textInput = frame1.locator('input[name="mytext1"]');
    await textInput.fill('Play wright - Frame Handling using frame');
    await page.pause();
    await expect(textInput).toHaveValue('Play wright - Frame Handling using frame');
});