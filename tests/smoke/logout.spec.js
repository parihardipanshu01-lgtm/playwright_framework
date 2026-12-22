const { test, expect } = require('../fixtures/test');

test.describe('Smoke - logout', () => {
  test.setTimeout(60_000);

  test('account login and logout flow is available', async ({
    page,
    authPage,
    credentials,
  }) => {
    await page.goto('/');
    await authPage.openSignup();
    expect(await authPage.signup(credentials.username, credentials.password))
      .toBe('Sign up successful.');

    await authPage.openLogin();
    await authPage.login(credentials.username, credentials.password);
    await expect(page.locator('#nameofuser')).toContainText(credentials.username);

    await authPage.logout();
    await expect(authPage.loginLink).toBeVisible();
    await expect(authPage.signupLink).toBeVisible();
    await expect(page.locator('#logout2')).toBeHidden();
  });
});
