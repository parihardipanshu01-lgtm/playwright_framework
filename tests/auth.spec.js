const { test, expect } = require('./fixtures/test');

test.describe('Demoblaze account', () => {
  test('signs up and logs in with the new account', async ({
    page,
    authPage,
    credentials,
  }) => {
    await page.goto('/');

    await authPage.openSignup();
    expect(await authPage.signup(credentials.username, credentials.password))
      .toBe('Sign up successful.');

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

  test('shows an alert for an incorrect password', async ({ page, authPage, credentials }) => {
    await page.goto('/');
    await authPage.openSignup();
    expect(await authPage.signup(credentials.username, credentials.password))
      .toBe('Sign up successful.');

    await authPage.openLogin();
    const dialogPromise = page.waitForEvent('dialog');
    await authPage.login(credentials.username, 'wrong-password', false);
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe('Wrong password.');
    await dialog.accept();
  });
});
