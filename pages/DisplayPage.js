
class DisplayPage {
  constructor(page) {
    this.page = page;
  }

  get themeButton() {
    return this.page.getByRole('button', {
      name: /^(dark|light)$/i
    });
  }

  async switchTheme() {
    await this.themeButton.click();
  }

  async getThemeButtonText() {
    return await this.themeButton.innerText();
  }
}

module.exports = { DisplayPage };
