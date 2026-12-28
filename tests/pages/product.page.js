class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.name');
    this.price = page.locator('.price-container');
    this.description = page.locator('#more-information');
    this.addToCartButton = page.getByRole('link', { name: 'Add to cart', exact: true });
  }

  async open(name) {
    await Promise.all([
      this.page.waitForURL(/prod\.html/, { timeout: 20_000 }),
      this.page.getByRole('link', { name, exact: true }).click(),
    ]);
    await this.title.waitFor({ state: 'visible' });
  }

  async addToCart() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.addToCartButton.click();
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    return message;
  }
}

module.exports = { ProductPage };
