import { expect, test } from '@playwright/test';
test('File Upload Handling - 1', async ({ page }) => {
  await page.goto('https://blueimp.github.io/jQuery-File-Upload/');
  const uploadFile = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator('input[name="files[]"]').click()
  ])
  await uploadFile[0].setFiles(['tests/filestoUpload/my_pic.png','tests/filestoUpload/subhash_pic.jpeg'])
  await page.waitForTimeout(5000);
});