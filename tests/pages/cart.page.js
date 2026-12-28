
const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.rows = page.locator('#tbodyid tr');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.orderModal = page.locator('#orderModal');
  }

  async goto() {
    await this.page.locator('#cartur').click();
    await this.page.waitForURL(/cart\.html/);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async placeOrder(details) {
    await this.placeOrderButton.click();
    await this.orderModal.waitFor({ state: 'visible' });

    for (const [field, value] of Object.entries(details)) {
      await this.orderModal.locator(`#${field}`).fill(value);
    }

    await this.orderModal.getByRole('button', { name: 'Purchase' }).click();

    const confirmation = this.page.getByRole('heading', {
      name: 'Thank you for your purchase!',
    });

    await confirmation.waitFor({ state: 'visible' });
    const message = await confirmation.innerText();

    await this.page.getByRole('button', { name: 'OK' }).click();

    return message;
  }

  async deleteFirstItem() {
    const currentCount = await this.rows.count();

    if (currentCount === 0) return;

    await this.rows.first()
      .getByRole('link', { name: 'Delete' })
      .click();

    await expect(this.rows).toHaveCount(currentCount - 1, {
      timeout: 10000,
    });
  }

  async clearCart() {
    while (await this.rows.count() > 0) {
      await this.deleteFirstItem();
    }

    await expect(this.rows).toHaveCount(0);
  }
}

module.exports = { CartPage };
