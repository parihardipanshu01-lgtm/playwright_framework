const { test: base, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/auth.page');
const { CartPage } = require('../pages/cart.page');
const { HomePage } = require('../pages/home.page');
const { ProductPage } = require('../pages/product.page');

const test = base.extend({
  credentials: async ({}, use) => {
    const { TEST_USERNAME: username, TEST_PASSWORD: password } = process.env;
    if (!username || !password) {
      throw new Error('Set TEST_USERNAME and TEST_PASSWORD in .env or Jenkins credentials.');
    }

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
