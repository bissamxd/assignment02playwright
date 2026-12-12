class ProductDetailsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.productName = page.locator('.inventory_details_name');
    this.price = page.locator('.inventory_details_price');
    this.addToCartBtn = page.getByRole('button', { name: 'Add to cart' });
    this.removeBtn = page.getByRole('button', { name: 'Remove' });
    this.backBtn = page.getByRole('button', { name: 'Back to products' });
  }

  productImage(name) {
    return this.page.getByRole('img', { name });
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }

  async backToProducts() {
    await this.backBtn.click();
  }
}

module.exports = { ProductDetailsPage };
