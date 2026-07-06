import { expect } from "@wdio/globals";
import appHelper from "../../utils/app.helper";
import credentials from "../test_data/credentials";
import { HomeAction } from "../actions/home.action";
import loginAction from "../actions/login.action";

describe("Home Page", () => {
  const homeAction = new HomeAction();

  beforeEach(async () => {
    await appHelper.reset();
  });

  afterEach(async function () {
    if (this.currentTest?.state === "failed") {
      await driver.saveScreenshot(
        `./reports/screenshots/${this.currentTest.title}.png`,
      );
    }
  });

  after(async () => {
    await appHelper.close();
  });

  it("should verify homepage, scroll, filter and logout", async () => {
    // Pastikan berada di halaman login
    const isLoginPage = await loginAction.isOnLoginPage();
    await expect(isLoginPage).toBe(true);

    // Login
    await loginAction.login(
      credentials.standard_user.username,
      credentials.standard_user.password,
    );

    // Pastikan login berhasil
    const isProductsVisible = await loginAction.waitForProducts();
    await expect(isProductsVisible).toBe(true);

    // Verify homepage
    await homeAction.verifyHomePage();

    // Scroll
    await homeAction.scroll("down");
    await homeAction.scroll("up");

    // Sorting modal
    await homeAction.tapModalSelectorButton();
    await homeAction.tapCloseFilterButton();

    // Logout
    await homeAction.tapBurgerMenuButton();
    await homeAction.tapLogoutButton();

    // Pastikan kembali ke login
    await expect(await loginAction.isOnLoginPage()).toBe(true);
  });

  it("should sort products Z-A", async () => {
    // Pastikan berada di halaman login
    const isLoginPage = await loginAction.isOnLoginPage();
    await expect(isLoginPage).toBe(true);

    // Login
    await loginAction.login(
      credentials.standard_user.username,
      credentials.standard_user.password,
    );

    // Pastikan login berhasil
    const isProductsVisible = await loginAction.waitForProducts();
    await expect(isProductsVisible).toBe(true);

    // Verify homepage
    await homeAction.verifyHomePage();

    // Sorting
    await homeAction.tapSortingButton();
    await homeAction.selectSortNameZA();
  });
});
