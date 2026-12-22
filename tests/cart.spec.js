const { test, expect } = require('./fixtures/test');

test.setTimeout(60_000);

test('adds a product to the cart and completes checkout', async ({
  page,
  homePage,
  productPage,
  cartPage,
}) => {
  await homePage.goto();
  await homePage.productLink('Samsung galaxy s6').click();

  expect(await productPage.addToCart()).toBe('Product added');

  await cartPage.goto();
  await expect(cartPage.rows).toHaveCount(1);
  await expect(cartPage.rows.first()).toContainText('Samsung galaxy s6');
  await expect(page.locator('#totalp')).toHaveText('360');

  expect(
    await cartPage.placeOrder({
      name: 'Playwright Test',
      country: 'United States',
      city: 'Seattle',
      card: '4111111111111111',
      month: '12',
      year: '2030',
    }),
  ).toBe('Thank you for your purchase!');
});

test('removes a product from the cart', async ({
  page,
  homePage,
  productPage,
  cartPage,
}) => {
  await homePage.goto();
  await productPage.open('Nokia lumia 1520');
  expect(await productPage.addToCart()).toBe('Product added');

  await cartPage.goto();
  await expect(cartPage.rows).toHaveCount(1);
  await cartPage.deleteFirstItem();
  await expect(cartPage.rows).toHaveCount(0);
  await expect(page.locator('#totalp')).toHaveText('');
});

test('adds multiple products and calculates the combined total', async ({
  page,
  homePage,
  productPage,
  cartPage,
}) => {
  await homePage.goto();

  await productPage.open('Samsung galaxy s6');
  expect(await productPage.addToCart()).toBe('Product added');

  await homePage.goto();
  await productPage.open('Nokia lumia 1520');
  expect(await productPage.addToCart()).toBe('Product added');

  await cartPage.goto();
  await expect(cartPage.rows).toHaveCount(2);
  await expect(page.locator('#totalp')).toHaveText('1180');
});

test('clears every item from a multi-product cart', async ({
  homePage,
  productPage,
  cartPage,
}) => {
  await homePage.goto();

  await productPage.open('Samsung galaxy s6');
  expect(await productPage.addToCart()).toBe('Product added');
  await homePage.goto();
  await productPage.open('Nokia lumia 1520');
  expect(await productPage.addToCart()).toBe('Product added');

  await cartPage.goto();
  await expect(cartPage.rows).toHaveCount(2);
  await cartPage.clearCart();
  await expect(cartPage.rows).toHaveCount(0);
});
