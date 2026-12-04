
class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameInput = page.getByLabel(/username\s*\/?\s*email/i);

    // Locate the password field by its HTML input type.
    this.passwordInput = page.locator('input[type="password"]');

    this.signInButton = page.getByRole('button', {
      name: /sign in/i
    });
  }

  async goto() {
    await this.page.goto('/Account/Login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}

module.exports = { LoginPage };
