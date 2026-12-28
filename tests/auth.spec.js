const { test, expect } = require('./fixtures/test');

test.describe('Demoblaze account', () => {
  test.describe.configure({ mode: 'serial' });
  test.setTimeout(60_000);

  test('authenticates with the configured account', async ({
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
    await expect(page.locator('#logout2')).toBeVisible();
  });

  test('shows an alert when login credentials do not exist', async ({
    page,
    authPage,
  }) => {
    await page.goto('/');
    await authPage.openLogin();

    const messagePromise = acceptNextDialog(page);
    await authPage.login(`missing_${Date.now()}`, 'invalid-password', false);
    expect(await messagePromise).toBe('User does not exist.');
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
    const messagePromise = acceptNextDialog(page);
    await authPage.login(credentials.username, 'wrong-password', false);
    expect(await messagePromise).toBe('Wrong password.');
  });
});

async function ensureAccountExists(authPage, credentials) {
  const result = await authPage.signup(credentials.username, credentials.password);
  expect(['Sign up successful.', 'This user already exist.']).toContain(result);
  await expect(authPage.signupModal).toBeHidden();
}

function acceptNextDialog(page) {
  return page.waitForEvent('dialog').then(async (dialog) => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });
}