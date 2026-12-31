import { expect, test } from '@playwright/test';

test('the carousel moves between the top rated products', async ({
  page,
}) => {
  await page.goto('/');
  const carousel = page.getByRole('region', {
    name: 'Top rated products',
  });
  // Highest rating first
  const candle = carousel.getByRole('heading', {
    name: 'Test candle',
  });
  const serum = carousel.getByRole('heading', { name: 'Test serum' });
  await carousel.scrollIntoViewIfNeeded();
  await expect(candle).toBeInViewport();
  await expect(serum).not.toBeInViewport();

  await carousel.getByRole('button', { name: 'Next slide' }).click();
  await expect(serum).toBeInViewport();
  await expect(candle).not.toBeInViewport();
  await expect(
    carousel.getByRole('button', { name: 'Go to slide 2' })
  ).toHaveAttribute('aria-current', 'true');

  // Wraps around at the end
  await carousel.getByRole('button', { name: 'Next slide' }).click();
  await expect(candle).toBeInViewport();

  await carousel
    .getByRole('button', { name: 'Go to slide 2' })
    .click();
  await expect(serum).toBeInViewport();
  await carousel
    .getByRole('link', { name: 'Shop Test serum' })
    .click();
  await expect(page).toHaveURL('/product/1');
});
