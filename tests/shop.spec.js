const { test, expect } = require('@playwright/test');

const baseUrl = process.env.PRACTICE_STORE_URL || 'http://127.0.0.1:4173';

test('a customer can check out with one notebook', async ({ page }) => {
  await page.goto(baseUrl);
  await page.getByRole('button', { name: 'Add Notebook' }).click();
  await expect(page.getByText('Total: LKR 650', { exact: true })).toBeVisible();
  await page.getByLabel('Email').fill('qa@example.test');
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByRole('status')).toHaveText('Order placed.');
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
});

test('catalog returns the notebook price', async ({ request }) => {
  const response = await request.get(baseUrl + '/api/products/notebook');
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({
    id: 'notebook',
    name: 'Notebook',
    price: 500
  });
});

test('TC-04 removes one notebook and updates the subtotal', async ({ page }) => {
  await page.goto(baseUrl);

  const addNotebook = page.getByRole('button', { name: 'Add Notebook' });
  await addNotebook.click();
  await addNotebook.click();
  await page.getByRole('button', { name: 'Remove Notebook' }).click();

  await expect(page.getByRole('listitem')).toContainText('Notebook × 1');
  await expect(page.getByText('Subtotal: LKR 500', { exact: true })).toBeVisible();
});


test('TC-02 gives free delivery at LKR 1,000', async ({ page }) => {
  await page.goto(baseUrl);

  const addNotebook = page.getByRole('button', {
    name: 'Add Notebook',
    exact: true
  });

  await addNotebook.click();
  await addNotebook.click();

  await expect(page.locator('#subtotal')).toHaveText('Subtotal: LKR 1,000');
  await expect(page.locator('#delivery')).toHaveText('Delivery: LKR 0');
  await expect(page.locator('#total')).toHaveText('Total: LKR 1,000');
});

test('TC-01 charges delivery at LKR 900', async ({ page }) => {
  await page.goto(baseUrl);

  await page.getByRole('button', { name: 'Add Notebook', exact: true }).click();
  const addPen = page.getByRole('button', { name: 'Add Pen', exact: true });
  for (let count = 0; count < 4; count++) {
    await addPen.click();
  }

  await expect(page.locator('#subtotal')).toHaveText('Subtotal: LKR 900');
  await expect(page.locator('#delivery')).toHaveText('Delivery: LKR 150');
  await expect(page.locator('#total')).toHaveText('Total: LKR 1,050');
});

test('TC-03 gives free delivery at LKR 1,100', async ({ page }) => {
  await page.goto(baseUrl);

  const addNotebook = page.getByRole('button', { name: 'Add Notebook', exact: true });
  await addNotebook.click();
  await addNotebook.click();
  await page.getByRole('button', { name: 'Add Pen', exact: true }).click();

  await expect(page.locator('#subtotal')).toHaveText('Subtotal: LKR 1,100');
  await expect(page.locator('#delivery')).toHaveText('Delivery: LKR 0');
  await expect(page.locator('#total')).toHaveText('Total: LKR 1,100');
});
