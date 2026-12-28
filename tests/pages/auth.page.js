class AuthPage {
  constructor(page) {
    this.page = page;
    this.signupLink = page.locator('#signin2');
    this.loginLink = page.locator('#login2');
    this.signupModal = page.locator('#signInModal');
    this.loginModal = page.locator('#logInModal');
  }

  async openSignup() {
    await this.signupLink.click();
    await this.signupModal.waitFor({ state: 'visible' });
  }

  async openLogin() {
    await this.loginLink.click();
    await this.loginModal.waitFor({ state: 'visible' });
  }

  async logout() {
    await this.page.locator('#logout2').click();
    await this.loginLink.waitFor({ state: 'visible' });
  }

  async signup(username, password) {
    await this.signupModal.locator('#sign-username').fill(username);
    await this.signupModal.locator('#sign-password').fill(password);
    const message = await this.submitAndAcceptDialog(
      this.signupModal.getByRole('button', { name: 'Sign up', exact: true }),
    );
    // On success the site closes the popup itself
    if (message !== 'Sign up successful.') {
      await this.signupModal.locator('.btn-secondary').click();
    }
    await this.signupModal.waitFor({ state: 'hidden' });
    return message;
  }

  async login(username, password, waitForSuccess = true) {
    await this.loginModal.locator('#loginusername').fill(username);
    await this.loginModal.locator('#loginpassword').fill(password);
    await this.loginModal.getByRole('button', { name: 'Log in', exact: true }).click();
    if (waitForSuccess) {
      await this.loginModal.waitFor({ state: 'hidden', timeout: 10000 });
      await this.page.locator('#logout2').waitFor({ state: 'visible', timeout: 10000 });
    }
  }

  async submitAndAcceptDialog(button) {
    const messagePromise = this.page.waitForEvent('dialog').then(async (dialog) => {
      const message = dialog.message();
      await dialog.accept();
      return message;
    });
    await button.click();
    return messagePromise;
  }
}

module.exports = { AuthPage };