import loginPage from "../pageobjects/login.page";

export class LoginAction {
  async enterUsername(username) {
    const fields = await $$(loginPage.usernameInput);
    if (fields.length >= 1) {
      await fields[0].setValue(username);
    }
  }

  async enterPassword(password) {
    const fields = await $$(loginPage.usernameInput);
    if (fields.length >= 2) {
      await fields[1].setValue(password);
    }
  }

  async tapLogin() {
    const btn = await $(loginPage.loginButton);
    await btn.click();
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.tapLogin();
  }

  async waitForProducts() {
    const products = await $(loginPage.productsTitle);
    await products.waitForExist({ timeout: 10000 });
    return products.isDisplayed();
  }

  async isOnLoginPage() {
    const btn = await $(loginPage.loginButton);
    return btn.isExisting();
  }

  async addProductToCart() {
    const button = await $(loginPage.addToCartButton);

    await button.waitForDisplayed({
      timeout: 10000,
    });

    await button.click();
  }

  async isProductAdded() {
    const removeButton = await $(loginPage.removeButton);

    await removeButton.waitForDisplayed({
      timeout: 10000,
    });

    return removeButton.isDisplayed();
  }
}

export default new LoginAction();
