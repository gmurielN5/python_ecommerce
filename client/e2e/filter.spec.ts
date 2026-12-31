import { expect, test } from '@playwright/test';

test('a visitor can shop by category', async ({ page }) => {
  await page.goto('/');
  const cards = page.getByRole('article');
  await expect(cards).toHaveCount(2);

  await page
    .getByRole('navigation', { name: 'Shop by category' })
    .getByRole('link', { name: 'Cleanse' })
    .click();
  await expect(page).toHaveURL('/?category=Cleanse');
  await expect(
    page.getByRole('heading', { name: 'Cleanse', level: 1 })
  ).toBeVisible();
  await expect(cards).toHaveCount(1);

  await cards
    .getByRole('button', { name: 'Add Test serum to cart' })
    .click();
  await expect(
    page.getByRole('link', { name: 'Cart, 1 item' })
  ).toBeVisible();
});

test('nothing runs off the side on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of [
    '/',
    '/?category=Home',
    '/product/1',
    '/login',
  ]) {
    await page.goto(path);
    await expect(
      page.getByRole('heading', { level: 1 })
    ).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }

  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('menuitem', { name: 'Cleanse' }).click();
  await expect(page).toHaveURL('/?category=Cleanse');
});
