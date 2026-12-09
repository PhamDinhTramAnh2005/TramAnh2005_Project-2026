import { test, expect } from '@playwright/test';

test('capture eight memories, persist progress, and revisit the gallery', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'BẢO TÀNG', exact: true })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => page.locator('img').evaluateAll(images => images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: `test-results/home-${test.info().project.name}.png`, fullPage: false });
  await page.getByRole('button', { name: 'VÀO HÀNH TRÌNH' }).click();
  for (let i = 0; i < 8; i++) {
    await expect.poll(() => page.locator('.artifact').evaluate(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)).toBe(true);
    if (i === 0) await page.screenshot({ path: `test-results/journey-${test.info().project.name}.png`, fullPage: false });
    await page.getByRole('button', { name: 'Chụp & lưu ký ức' }).click();
    await expect(page.getByRole('button', { name: '✓ Đã lưu ảnh' })).toBeDisabled();
    if (i < 7) await page.getByRole('button', { name: 'Tiếp theo →' }).click();
  }
  await page.getByRole('button', { name: 'Xem triển lãm →' }).click();
  await expect(page.getByRole('heading', { name: 'Tạm biệt, để gặp lại.' })).toBeVisible();
  await expect(page.locator('.collected')).toHaveCount(8);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: `test-results/gallery-${test.info().project.name}.png`, fullPage: false });
  await page.reload();
  await page.getByRole('button', { name: 'VÀO HÀNH TRÌNH' }).click();
  await expect(page.getByText('8 / 8 ký ức đã lưu')).toBeVisible();
});

test('invalid persisted progress is ignored and messages remain accessible', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('bye-bye-museum:photos:v1', '[0,0,-1,99,"1"]'));
  await page.goto('/');
  await page.getByRole('button', { name: 'VÀO HÀNH TRÌNH' }).click();
  await expect(page.getByText('1 / 8 ký ức đã lưu')).toBeVisible();
  await page.locator('summary').click();
  await expect(page.getByText(/Mặt trống khắc/)).toBeVisible();
  await expect(page.getByRole('button', { name: '← Trước', exact: true })).toBeDisabled();
});
