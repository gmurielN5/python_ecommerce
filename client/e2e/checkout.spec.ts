import { expect, test } from '@playwright/test';

test('a customer can register, buy a product and see the order', async ({
  page,
}) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  await test.step('register', async () => {
    await page.goto('/register');
    await page.getByLabel('Name').fill('Test Customer');
    await page.getByLabel('Email Address').fill('customer@example.com');
    await page.locator('#password').fill('a-test-password');
    await page.locator('#passwordConfirm').fill('a-test-password');
    await page.getByRole('button', { name: 'Register' }).click();
    await expect(page).toHaveURL('/');
  });

  await test.step('add two of a product to the cart', async () => {
    await expect(
      page.getByRole('heading', { name: 'Latest Products' })
    ).toBeVisible();
    // The carousel shows the name too; the last one is the product card
    await page.getByText('Test serum', { exact: true }).last().click();
    await expect(page).toHaveURL(/\/product\/1$/);
    await page.getByRole('combobox').first().click();
    await page.getByRole('option', { name: '2', exact: true }).click();
    await page.getByRole('button', { name: 'Add to Cart' }).click();
    await expect(page).toHaveURL('/cart/1?qty=2');
  });

  await test.step('check out', async () => {
    await page.getByRole('button', { name: 'Proceed To Checkout' }).click();
    await page.getByLabel('Address').fill('1 Test Street');
    await page.getByLabel('City').fill('London');
    await page.getByLabel('Postal Code').fill('N1 1AA');
    await page.getByLabel('Country').fill('UK');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL('/payment');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL('/placeorder');
    await page.getByRole('button', { name: 'Place Order' }).click();
  });

  await test.step('see the order with the right total', async () => {
    await expect(page).toHaveURL(/\/order\/\d+$/);
    await expect(page.getByText('1 Test Street, London')).toBeVisible();
    // 2 x 20.00, plus 10.00 shipping and 8.2% tax
    await expect(page.getByText('$53.28')).toBeVisible();
    await expect(page.getByText('Not Paid')).toBeVisible();
  });

  await test.step('stock has gone down', async () => {
    await page.goto('/product/1');
    await page.getByRole('combobox').first().click();
    await expect(page.getByRole('option')).toHaveCount(3);
  });

  expect(pageErrors).toEqual([]);
});
