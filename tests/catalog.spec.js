const { test, expect } = require('./fixtures/test');

test.setTimeout(60_000);

test.describe('Demoblaze catalog', () => {
  test('filters products by category', async ({ page, homePage }) => {
    await homePage.goto();

    await homePage.selectCategory('Phones');
    await expect(homePage.productCards).toHaveCount(7);
    await expect(homePage.productCards.first()).toContainText('Samsung galaxy s6');

    await homePage.selectCategory('Laptops');
    await expect(homePage.productCards.first()).toContainText('Sony vaio i5');

    await homePage.selectCategory('Monitors');
    await expect(homePage.productCards).toHaveCount(2);
    await expect(homePage.productCards.first()).toContainText('Apple monitor 24');
  });

  test('shows product information and adds the item to cart', async ({
    page,
    homePage,
    productPage,
  }) => {
    await homePage.goto();
    await homePage.selectCategory('Laptops');
    await productPage.open('Sony vaio i5');

    await expect(productPage.title).toHaveText('Sony vaio i5');
    await expect(productPage.price).toContainText('$790');
    await expect(productPage.description).toContainText('Sony');
    expect(await productPage.addToCart()).toBe('Product added');

    await page.locator('#cartur').click();
    await expect(page.locator('#tbodyid tr')).toContainText('Sony vaio i5');
  });

  test('opens and closes the sample navigation pages', async ({ homePage }) => {
    await homePage.goto();
    const initialProduct = await homePage.productCards.first().innerText();

    await homePage.goToNextPage();
    await expect(homePage.nextButton).toBeAttached();
    await expect(homePage.productCards.first()).not.toContainText(initialProduct);

    const nextProduct = await homePage.productCards.first().innerText();
    await homePage.goToPreviousPage();
    await expect(homePage.productCards.first()).not.toContainText(nextProduct);
  });

  test('sends a message through the contact form', async ({ page, homePage }) => {
    await homePage.goto();
    await homePage.openContact();

    await homePage.sendContact({
      email: 'playwright@example.com',
      name: 'Playwright Test',
      message: 'Automated end-to-end test message',
    });

    await expect(homePage.contactModal).toBeHidden();
  });

  test('opens and closes the About Us modal', async ({ homePage }) => {
    await homePage.goto();
    await homePage.openAbout();

    await expect(homePage.aboutModal).toBeVisible();
    await expect(homePage.aboutModal.getByRole('heading', { name: 'About us' }))
      .toBeVisible();

    await homePage.closeAbout();
    await expect(homePage.aboutModal).toBeHidden();
  });

  test('returns to the home page from the navigation', async ({ page, homePage }) => {
    await homePage.goto();
    await homePage.selectCategory('Monitors');
    await page.getByRole('link', { name: 'Home', exact: false }).first().click();

    await expect(page).toHaveURL(/demoblaze\.com\/(?:index\.html)?(?:#.*)?$/);
    await expect(homePage.productCards.first()).toBeVisible();
  });
});
