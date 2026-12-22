const { test, expect } = require('../fixtures/test');

test.describe('Smoke - modals', () => {
  test.setTimeout(60_000);

  test('login modal opens and closes', async ({ page, authPage }) => {
    await page.goto('/');
    await authPage.openLogin();
    await expect(authPage.loginModal).toBeVisible();

    await authPage.loginModal.locator('.btn-secondary').click();
    await expect(authPage.loginModal).toBeHidden();
  });

  test('signup modal opens and closes', async ({ page, authPage }) => {
    await page.goto('/');
    await authPage.openSignup();
    await expect(authPage.signupModal).toBeVisible();

    await authPage.signupModal.locator('.btn-secondary').click();
    await expect(authPage.signupModal).toBeHidden();
  });

  test('contact modal opens and closes', async ({ page, homePage }) => {
    await homePage.goto();
    await homePage.openContact();
    await expect(homePage.contactModal).toBeVisible();

    await homePage.contactModal.locator('.btn-secondary').click();
    await expect(homePage.contactModal).toBeHidden();
  });
});
