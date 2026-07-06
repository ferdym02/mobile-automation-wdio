class AppHelper {
  async launch() {
    await driver.activateApp("com.swaglabsmobileapp");
  }

  async close() {
    await driver.terminateApp("com.swaglabsmobileapp");
  }

  async reset() {
    await driver.terminateApp("com.swaglabsmobileapp");
    await driver.activateApp("com.swaglabsmobileapp");
  }
}

module.exports = new AppHelper();
