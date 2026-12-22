const { test, expect } = require('../fixtures/test');

test.describe('Smoke - navigation', () => {
  test.setTimeout(60_000);

  test('home page loads and displays key navigation', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('STORE');
    await expect(page.getByRole('link', { name: 'Cart', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible();
  });

  test('cart page opens from the navigation', async ({ page, cartPage }) => {
    await page.goto('/');
    await cartPage.goto();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByRole('button', { name: 'Place Order' })).toBeVisible();
  });
});
