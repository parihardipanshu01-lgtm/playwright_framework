const { test, expect } = require('../fixtures/test');

test.describe('Smoke - catalog', () => {
  test.setTimeout(60_000);

  test('product catalog cards are visible', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#tbodyid .card').first()).toBeVisible();
    await expect(page.locator('#tbodyid .card')).toHaveCount(9);
  });

  test('Phones category filters the catalog', async ({ page, homePage }) => {
    await homePage.goto();
    await homePage.selectCategory('Phones');

    await expect(page.locator('#tbodyid .card')).toHaveCount(7);
  });

  test('Laptops category filters the catalog', async ({ page, homePage }) => {
    await homePage.goto();
    await homePage.selectCategory('Laptops');

    await expect(page.locator('#tbodyid .card')).toHaveCount(6);
  });

  test('Monitors category filters the catalog', async ({ page, homePage }) => {
    await homePage.goto();
    await homePage.selectCategory('Monitors');

    await expect(page.locator('#tbodyid .card').first()).toContainText('Apple monitor 24');
    await expect(page.locator('#tbodyid .card')).toHaveCount(2);
  });
});
