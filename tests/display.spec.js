
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

async function loginAsAdmin(page) {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  test.skip(!username || !password, 'Admin credentials are missing from .env');

  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page).toHaveURL(/\/Dashboard\/Admin/i);
}

async function getThemeButton(page) {
  return page.locator('button[data-theme-toggle]');
}

async function switchToTheme(page, targetTheme) {
  const themeButton = await getThemeButton(page);
  const currentTheme = await page.locator('html').getAttribute('data-theme');

  if (currentTheme !== targetTheme) {
    await themeButton.click();
  }

  await expect(page.locator('html')).toHaveAttribute('data-theme', targetTheme);
  await expect(page.locator('html')).toHaveAttribute('data-bs-theme', targetTheme);
}

test.describe('Display Module', () => {

  test('DIS-UI-005 - Switch to dark mode', async ({ page }) => {
    await loginAsAdmin(page);

    const themeButton = await getThemeButton(page);

    // Start from light mode.
    await switchToTheme(page, 'light');

    // Switch to dark mode.
    await themeButton.click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
    await expect(themeButton.locator('[data-theme-toggle-text]')).toHaveText('Light');
    await expect(themeButton).toHaveAttribute('aria-label', 'Switch to light mode');
    await expect(themeButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('DIS-HP-002 - Switch to light mode', async ({ page }) => {
    await loginAsAdmin(page);

    const themeButton = await getThemeButton(page);

    // Start from dark mode.
    await switchToTheme(page, 'dark');

    // Switch to light mode.
    await themeButton.click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'light');
    await expect(themeButton.locator('[data-theme-toggle-text]')).toHaveText('Dark');
    await expect(themeButton).toHaveAttribute('aria-label', 'Switch to dark mode');
    await expect(themeButton).toHaveAttribute('aria-pressed', 'false');
  });

  test('DIS-UP-010 - Keyboard accessibility', async ({ page }) => {
    await loginAsAdmin(page);

    const themeButton = await getThemeButton(page);

    // Ensure the page starts in light mode.
    await switchToTheme(page, 'light');

    // Focus the theme button and activate it using the keyboard.
    await themeButton.focus();
    await expect(themeButton).toBeFocused();

    await themeButton.press('Enter');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(themeButton.locator('[data-theme-toggle-text]')).toHaveText('Light');
    await expect(themeButton).toHaveAttribute('aria-pressed', 'true');
  });

});
