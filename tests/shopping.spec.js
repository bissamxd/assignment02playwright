const { test, expect } = require('@playwright/test');
const { SignInPage } = require('../pages/signin');
const { InventoryPage } = require('../pages/inventory');
const { ProductDetailsPage } = require('../pages/productDetails');
const { CartPage } = require('../pages/cart');
const { SideMenu } = require('../pages/sideMenu');
const testData = require('../data/testData.json');

test.describe('sauce demo shopping', () => {
  test.beforeEach(async ({ page }) => {
    const signIn = new SignInPage(page);
    await signIn.visit();
    await signIn.loginAs(testData.validUser.username, testData.validUser.password);
  });

  test('add a product from its details page', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const details = new ProductDetailsPage(page);
    const product = testData.products.details;

    await inventory.openProduct(product);
    await expect(details.productName).toHaveText(product);
    await expect(details.productImage(product)).toBeVisible();

    await details.addToCart();
    await expect(details.removeBtn).toBeVisible();
    await expect(inventory.cartBadge).toHaveText('1');

    await details.backToProducts();
    await expect(inventory.title).toHaveText(testData.messages.inventoryHeading);
  });

  test('remove an item from the cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const [first, second] = testData.products.cart;

    await inventory.addToCart(first);
    await inventory.addToCart(second);
    await expect(inventory.cartBadge).toHaveText('2');

    await inventory.openCart();
    await expect(cart.items).toHaveCount(2);

    await cart.removeItem(first);
    await expect(cart.items).toHaveCount(1);
    await expect(cart.item(second)).toBeVisible();
    await expect(inventory.cartBadge).toHaveText('1');

    await cart.continueShopping();
    await expect(inventory.title).toHaveText(testData.messages.inventoryHeading);
  });

  test('log out from the side menu', async ({ page }) => {
    const menu = new SideMenu(page);
    const signIn = new SignInPage(page);

    await menu.logout();
    await expect(signIn.loginBtn).toBeVisible();
    await expect(signIn.usernameInput).toBeEmpty();
  });
});
