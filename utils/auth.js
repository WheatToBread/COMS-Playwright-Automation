const { LoginPage } = require('../pages/LoginPage');

async function loginAsAdmin(page) {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    return false;
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
  return true;
}

module.exports = { loginAsAdmin };
