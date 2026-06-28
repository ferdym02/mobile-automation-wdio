export class LoginPage {
  get loginButton() {
    return 'android=new UiSelector().text("LOGIN")';
  }

  get productsTitle() {
    return 'android=new UiSelector().text("PRODUCTS")';
  }

  get usernameInput() {
    return "android.widget.EditText";
  }

  get addToCartButton() {
    return "~test-ADD TO CART";
  }

  get removeButton() {
    return "~test-REMOVE";
  }
}

export default new LoginPage();
