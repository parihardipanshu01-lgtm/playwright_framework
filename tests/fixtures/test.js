const { test: base, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/auth.page');
const { CartPage } = require('../pages/cart.page');
const { HomePage } = require('../pages/home.page');
const { ProductPage } = require('../pages/product.page');

const test = base.extend({
  credentials: async ({}, use) => {
    const username =
      process.env.TEST_USERNAME ||
      `playwright_${Date.now()}_${Math.random().toString(36).slice(2)}@example.com`;
    const password = process.env.TEST_PASSWORD || 'Playwright_Test_123!';

    await use({ username, password });
  },
  authPage: async ({ page }, use) => {
    await use(new AuthPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

module.exports = { test, expect };
