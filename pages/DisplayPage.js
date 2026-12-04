class DisplayPage {
  constructor(page) {
    this.page = page;
  }

  get themeRoot() {
    return this.page.locator('html');
  }

  get themeButton() {
    return this.page.getByRole('button', {
      name: /switch to (dark|light) mode/i
    });
  }

  get themeButtonText() {
    return this.themeButton.locator('[data-theme-toggle-text]');
  }

  async ensureTheme(targetTheme) {
    const currentTheme = await this.themeRoot.getAttribute('data-theme');
    if (currentTheme !== targetTheme) {
      await this.themeButton.click();
    }
  }

  async toggleTheme() {
    await this.themeButton.click();
  }

  async focusThemeButton() {
    await this.themeButton.focus();
  }

  async activateThemeButtonWithKeyboard(key = 'Enter') {
    await this.themeButton.press(key);
  }
}

module.exports = { DisplayPage };
