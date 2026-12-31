import { expect, test } from '@playwright/test';

test('a slow server start is explained', async ({ page }) => {
  let wakeUp = () => {};
  const awake = new Promise<void>((resolve) => (wakeUp = resolve));
  await page.route('**/api/health/', async (route) => {
    await awake;
    await route.continue();
  });

  await page.goto('/');
  const notice = page.getByText('Waking up the demo server');
  await expect(notice).toBeVisible();

  wakeUp();
  await expect(notice).toBeHidden();
});
