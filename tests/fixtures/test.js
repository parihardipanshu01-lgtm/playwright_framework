const { test: base, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/auth.page');
const { CartPage } = require('../pages/cart.page');
const { HomePage } = require('../pages/home.page');
const { ProductPage } = require('../pages/product.page');

const generatedCredentials = {
  username: `playwright_${Date.now()}_${Math.random().toString(36).slice(2)}@example.com`,
  password: 'Playwright_Test_123!',
};

const test = base.extend({
  credentials: async ({}, use) => {
    const username = process.env.TEST_USERNAME || generatedCredentials.username;
    const password = process.env.TEST_PASSWORD || generatedCredentials.password;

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
