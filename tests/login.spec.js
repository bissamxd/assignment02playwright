const { test } = require('@playwright/test');
const { SignInPage } = require('../pages/signin');

test.describe('sauce demo login', () => {
  test('valid user can log in', async ({ page }) => {
    const signIn = new SignInPage(page);
    await signIn.visit();
    await signIn.loginAsStandardUser();
  });

  test('wrong password shows error', async ({ page }) => {
    const signIn = new SignInPage(page);
    await signIn.visit();
    await signIn.loginWithWrongPassword();
  });
});
