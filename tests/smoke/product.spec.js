const { test, expect } = require('../fixtures/test');

test.describe('Smoke - product', () => {
  test.setTimeout(60_000);

  test('product detail page shows title and price', async ({ page, homePage, productPage }) => {
    await homePage.goto();
    await productPage.open('Samsung galaxy s6');

    await expect(productPage.title).toHaveText('Samsung galaxy s6');
    await expect(productPage.price).toContainText('$360');
  });
});
