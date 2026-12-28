class HomePage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('#tbodyid .card');
    this.nextButton = page.locator('#next2');
    this.previousButton = page.locator('#prev2');
    this.contactLink = page.getByRole('link', { name: 'Contact', exact: true });
    this.aboutLink = page.getByRole('link', { name: 'About us', exact: true });
    this.contactModal = page.locator('#exampleModal');
    this.aboutModal = page.locator('#videoModal');
  }

  async goto() {
    await this.page.goto('/#carouselExampleIndicators');
  }

  async selectCategory(category) {
    await this.page.getByRole('link', { name: category, exact: true }).click();
    await this.productCards.first().waitFor({ state: 'visible' });
  }

  productLink(name) {
    return this.page.getByRole('link', { name, exact: true });
  }

  async goToNextPage() {
    const currentFirstProduct = await this.productCards.first().innerText();
    await this.nextButton.click();
    await this.page.waitForFunction(
      (previousText) => document.querySelector('#tbodyid .card')?.innerText !== previousText,
      currentFirstProduct,
      { timeout: 20_000 },
    );
  }

  async goToPreviousPage() {
    const currentFirstProduct = await this.productCards.first().innerText();
    await this.previousButton.click();
    await this.page.waitForFunction(
      (previousText) => document.querySelector('#tbodyid .card')?.innerText !== previousText,
      currentFirstProduct,
      { timeout: 20_000 },
    );
  }

  async openContact() {
    await this.contactLink.click();
    await this.contactModal.waitFor({ state: 'visible' });
  }

  async sendContact({ email, name, message }) {
    await this.contactModal.locator('#recipient-email').fill(email);
    await this.contactModal.locator('#recipient-name').fill(name);
    await this.contactModal.locator('#message-text').fill(message);
    await this.contactModal.getByRole('button', { name: 'Send message' }).click();
    await this.contactModal.waitFor({ state: 'hidden' });
  }

  async openAbout() {
    await this.aboutLink.click();
    await this.aboutModal.waitFor({ state: 'visible' });
  }

  async closeAbout() {
    await this.aboutModal.locator('.btn-secondary').click();
    await this.aboutModal.waitFor({ state: 'hidden' });
  }
}

module.exports = { HomePage };
