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
const result = await authPage.signup(credentials.username, credentials.password);
expect(['Sign up successful.', 'This user already exist.']).toContain(result);

const modal = authPage.page.locator('#signInModal');
if (result === 'This user already exist.') {
  await modal.locator('.modal-footer').getByRole('button', { name: 'Close' }).click();
}
await expect(modal).toBeHidden();

    await authPage.openLogin();
    await authPage.login(credentials.username, credentials.password);
    await expect(page.locator('#nameofuser')).toContainText(credentials.username);

    await authPage.logout();
    await expect(authPage.loginLink).toBeVisible();
    await expect(authPage.signupLink).toBeVisible();
    await expect(page.locator('#logout2')).toBeHidden();
  });
});
