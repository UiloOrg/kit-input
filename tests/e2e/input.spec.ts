import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('input：贴边前后缀按钮与搜索', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const search = page.locator('.u-input').filter({ has: page.locator('input[name="search"]') });
  await search.locator('input').fill('uilo');
  await search.locator('.u-input__append').click();
  await expect(page.locator('.hint')).toContainText('搜索：uilo');
  await captureStep(page, testInfo, '02-append');

  const keyword = page.locator('.u-input').filter({ has: page.locator('input[name="keyword"]') });
  await keyword.locator('.u-input__prepend').click();
  await expect(page.locator('.hint')).toContainText('筛选：全部应用');
  await captureStep(page, testInfo, '03-prepend');

  const prependBox = await keyword.locator('.u-input__prepend').boundingBox();
  const inputBox = await keyword.boundingBox();
  expect(prependBox?.height).toBeCloseTo((inputBox?.height ?? 0) - 2, 0);
  await expect(keyword.locator('.u-input__append')).toBeVisible();

  expect(errors).toEqual([]);
});
