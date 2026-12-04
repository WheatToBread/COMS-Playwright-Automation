const { test, expect } = require('@playwright/test');
const { DisplayPage } = require('../pages/DisplayPage');
const { loginAsAdmin } = require('../utils/auth');

test.describe('Display Module', () => {
  let displayPage;

  test.beforeEach(async ({ page }) => {
    const loggedIn = await loginAsAdmin(page);
    test.skip(!loggedIn, 'Admin credentials are missing from .env');
    await expect(page).toHaveURL(/\/Dashboard\/Admin/i);
    displayPage = new DisplayPage(page);
  });

  test('DIS-UI-005 - Switch to dark mode', async ({ page }) => {
    await displayPage.ensureTheme('light');
    await displayPage.toggleTheme();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
    await expect(displayPage.themeButtonText).toHaveText('Light');
    await expect(displayPage.themeButton).toHaveAttribute('aria-label', 'Switch to light mode');
    await expect(displayPage.themeButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('DIS-HP-002 - Switch to light mode', async ({ page }) => {
    await displayPage.ensureTheme('dark');
    await displayPage.toggleTheme();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'light');
    await expect(displayPage.themeButtonText).toHaveText('Dark');
    await expect(displayPage.themeButton).toHaveAttribute('aria-label', 'Switch to dark mode');
    await expect(displayPage.themeButton).toHaveAttribute('aria-pressed', 'false');
  });

  test('DIS-UP-010 - Keyboard accessibility', async ({ page }) => {
    await displayPage.ensureTheme('light');
    await displayPage.focusThemeButton();
    await expect(displayPage.themeButton).toBeFocused();

    await displayPage.activateThemeButtonWithKeyboard('Enter');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(displayPage.themeButtonText).toHaveText('Light');
    await expect(displayPage.themeButton).toHaveAttribute('aria-pressed', 'true');
  });
});
