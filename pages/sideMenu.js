class SideMenu {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.openBtn = page.getByRole('button', { name: 'Open Menu' });
    this.closeBtn = page.getByRole('button', { name: 'Close Menu' });
    this.allItemsLink = page.getByRole('link', { name: 'All Items' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.resetLink = page.getByRole('link', { name: 'Reset App State' });
  }

  async open() {
    await this.openBtn.click();
  }

  async close() {
    await this.closeBtn.click();
  }

  async logout() {
    await this.open();
    await this.logoutLink.click();
  }

  async goToAllItems() {
    await this.open();
    await this.allItemsLink.click();
  }
}

module.exports = { SideMenu };
