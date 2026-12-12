class CartPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.items = page.locator('.cart_item');
    this.checkoutBtn = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingBtn = page.getByRole('button', { name: 'Continue Shopping' });
  }

  item(name) {
    return this.items.filter({ hasText: name });
  }

  async removeItem(name) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping() {
    await this.continueShoppingBtn.click();
  }
}

module.exports = { CartPage };
