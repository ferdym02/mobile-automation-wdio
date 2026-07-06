import { expect } from "@wdio/globals";
import loginAction from "../actions/login.action";
import appHelper from "../../utils/app.helper";
import credentials from "../test_data/credentials";
import { HomeAction } from "../actions/home.action";

describe("Swag Labs App", () => {
  const homeAction = new HomeAction();
  beforeEach(async () => {
    await appHelper.reset();
  });

  afterEach(async function () {
    if (this.currentTest?.state === "failed") {
      await driver.takeScreenshot();
      await driver.saveScreenshot(
        `./reports/screenshots/${this.currentTest.title}.png`,
      );
    }
  });

  after(async () => {
    await appHelper.close();
  });

  it("should logout successfully", async () => {
    const isLoginPage = await loginAction.isOnLoginPage();
    await expect(isLoginPage).toBe(true);

    await loginAction.login(
      credentials.standard_user.username,
      credentials.standard_user.password,
    );

    const isProductsVisible = await loginAction.waitForProducts();
    await expect(isProductsVisible).toBe(true);

    await homeAction.tapBurgerMenuButton();

    await homeAction.tapLogoutButton();

    const backToLogin = await loginAction.isOnLoginPage();
    await expect(backToLogin).toBe(true);
  });

  it("should login successfully with standard user", async () => {
    const isLoginPage = await loginAction.isOnLoginPage();
    await expect(isLoginPage).toBe(true);
    await loginAction.login(
      credentials.standard_user.username,
      credentials.standard_user.password,
    );
    const isProductsVisible = await loginAction.waitForProducts();
    await expect(isProductsVisible).toBe(true);
  });

  it("should fail login with unreg user", async () => {
    const isLoginPage = await loginAction.isOnLoginPage();
    await expect(isLoginPage).toBe(true);
    await loginAction.login(
      credentials.unreg_user.username,
      credentials.unreg_user.password,
    );

    const isFailed = await loginAction.isLoginFailed();

    await expect(isFailed).toBe(true);
  });
});
