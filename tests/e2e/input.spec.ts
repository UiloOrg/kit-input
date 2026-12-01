import { expect, test, type Locator } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const field = (scope: Locator, name: string): Locator =>
  scope.locator(`.u-input:has(input[name="${name}"])`);

test('input：清空、计数、尺寸、前后缀与原生属性', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const basic = page.locator('#app');
  const appName = field(basic, 'app-name').locator('input');
  await appName.fill('Uilo App');
  await expect(appName).toHaveValue('Uilo App');

  const clearable = field(basic, 'clearable');
  await clearable.locator('input').fill('remove me');
  await clearable.locator('.u-input__clear').click();
  await expect(clearable.locator('input')).toHaveValue('');
  await captureStep(page, testInfo, '02-basic');

  const limited = field(basic, 'limited');
  await limited.locator('input').fill('abcdefghijklmnopqrstuvwxyz');
  await expect(limited.locator('input')).toHaveValue('abcdefghijklmnopqrst');
  await expect(limited.locator('.u-input__count')).toHaveText('20 / 20');
  await expect(basic.locator('#bad')).toHaveAttribute('aria-invalid', 'true');
  await expect(field(basic, 'readonly').locator('input')).toHaveAttribute('readonly', '');
  await expect(field(basic, 'disabled').locator('input')).toBeDisabled();
  await captureStep(page, testInfo, '03-count');

  const sizes = page.locator('#sizes');
  const heights = await sizes
    .locator('.u-input')
    .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).height));
  expect(heights).toEqual(['30px', '34px', '38px']);
  await captureStep(page, testInfo, '04-sizes');

  const features = page.locator('#features');
  const search = field(features, 'search');
  await search.locator('input').fill('uilo');
  await search.locator('.u-input__append').click();
  await expect(features.locator('.hint')).toContainText('搜索：uilo');

  const keyword = field(features, 'keyword');
  await keyword.locator('.u-input__prepend').click();
  await expect(features.locator('.hint')).toContainText('筛选：全部应用');
  const prependBox = await keyword.locator('.u-input__prepend').boundingBox();
  const inputBox = await keyword.boundingBox();
  expect(prependBox?.height).toBeCloseTo((inputBox?.height ?? 0) - 2, 0);
  await captureStep(page, testInfo, '05-features');

  const native = page.locator('#native');
  const email = native.locator('#input-native');
  await expect(email).toHaveAttribute('required', '');
  await expect(email).toHaveAttribute('minlength', '5');
  await expect(email).toHaveAttribute('aria-labelledby', 'input-native-label');
  await expect(email).toHaveAttribute('aria-describedby', 'input-native-hint');
  await email.fill('bad');
  expect(await email.evaluate((el: HTMLInputElement) => el.checkValidity())).toBe(false);
  await email.fill('name@example.com');
  expect(await email.evaluate((el: HTMLInputElement) => el.checkValidity())).toBe(true);
  await expect(page.getByRole('textbox', { name: '搜索' })).toBeVisible();
  await captureStep(page, testInfo, '06-native');

  expect(errors).toEqual([]);
});
