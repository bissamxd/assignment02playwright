const { expect } = require('@playwright/test');
const testData = require('../data/testData.json');

class SignInPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginBtn = page.getByRole('button', { name: 'Login', exact: true });
    this.errorMsg = page.getByRole('heading', { name: /Epic sadface/ });
    // "Products" title is just a span, no role to grab
    this.productsTitle = page.locator('.title');
  }

  async visit() {
    await this.page.goto(testData.baseUrl);
  }

  // fills the form and submits, used by every test that needs a logged in user
  async loginAs(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }

  async loginAsStandardUser() {
    await this.loginAs(testData.validUser.username, testData.validUser.password);
    await expect(this.productsTitle).toHaveText(testData.messages.inventoryHeading);
    await this.page.screenshot({ path: 'screenshots/valid-login.png', fullPage: true });
  }

  async loginWithWrongPassword() {
    await this.loginAs(testData.invalidUser.username, testData.invalidUser.password);
    await expect(this.errorMsg).toHaveText(testData.messages.loginError);
    await this.page.screenshot({ path: 'screenshots/invalid-login.png', fullPage: true });
  }
}

module.exports = { SignInPage };
