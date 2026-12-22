const { test, expect } = require('./fixtures/test');

test.describe('Demoblaze account', () => {
  test.describe.configure({ mode: 'serial' });

  test('authenticates with the configured account', async ({
    page,
    authPage,
    credentials,
  }) => {
    await page.goto('/');

    await authPage.openSignup();
    await ensureAccountExists(authPage, credentials);

    if (await page.locator('#logout2').isVisible()) {
      await page.locator('#logout2').click();
      await expect(authPage.loginLink).toBeVisible();
    }

    await authPage.openLogin();
    await authPage.login(credentials.username, credentials.password);
    await expect(page.locator('#nameofuser')).toContainText(credentials.username);
    await expect(page.locator('#logout2')).toBeVisible();
  });

  test('shows an alert when login credentials do not exist', async ({
    page,
    authPage,
  }) => {
    await page.goto('/');
    await authPage.openLogin();

    const dialogPromise = page.waitForEvent('dialog');
    await authPage.login(`missing_${Date.now()}`, 'invalid-password', false);
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('User does not exist.');
    await dialog.accept();
  });

  test('logs out and returns to the signed-out navigation', async ({
    page,
    authPage,
    credentials,
  }) => {
    await page.goto('/');
    await authPage.openSignup();
    await ensureAccountExists(authPage, credentials);

    await authPage.openLogin();
    await authPage.login(credentials.username, credentials.password);
    await expect(page.locator('#nameofuser')).toContainText(credentials.username);

    await authPage.logout();
    await expect(authPage.loginLink).toBeVisible();
    await expect(authPage.signupLink).toBeVisible();
    await expect(page.locator('#logout2')).toBeHidden();
  });

  test('shows an alert for an incorrect password', async ({ page, authPage, credentials }) => {
    await page.goto('/');
    await authPage.openSignup();
    await ensureAccountExists(authPage, credentials);

    await authPage.openLogin();
    const dialogPromise = page.waitForEvent('dialog');
    await authPage.login(credentials.username, 'wrong-password', false);
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Wrong password.');
    await dialog.accept();
  });
});

async function ensureAccountExists(authPage, credentials) {
  const result = await authPage.signup(credentials.username, credentials.password);
  expect(['Sign up successful.', 'This user already exist.']).toContain(result);

  const modal = authPage.page.locator('#signInModal');
  if (result === 'This user already exist.') {
    await modal.locator('.modal-footer').getByRole('button', { name: 'Close' }).click();
  }
  await expect(modal).toBeHidden();
}