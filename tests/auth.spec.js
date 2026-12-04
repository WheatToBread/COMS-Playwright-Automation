
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const accounts = [
  {
    role: 'Admin',
    username: process.env.ADMIN_USERNAME,
    password: process.env.ADMIN_PASSWORD
  },
  {
    role: 'Resident',
    username: process.env.RESIDENT_USERNAME,
    password: process.env.RESIDENT_PASSWORD
  },
  {
    role: 'LGU',
    username: process.env.LGU_USERNAME,
    password: process.env.LGU_PASSWORD
  }
];

for (const account of accounts) {
  test(`AUTH - ${account.role} can log in`, async ({ page }) => {
    test.skip(
      !account.username || !account.password,
      `${account.role} credentials are not configured in .env`
    );

    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(account.username, account.password);

    // A successful login should leave the login page.
    await expect(page).not.toHaveURL(/\/Account\/Login/i);

    // The login form should no longer be visible.
    await expect(loginPage.usernameInput).toBeHidden();
  });
}
