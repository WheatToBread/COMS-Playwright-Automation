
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

test.describe('Notifications Module', () => {

  test('NOT-001 - View notification list', async ({ page }) => {
    await loginAsAdmin(page);

    await page.goto('/Notifications');

    await expect(page).toHaveURL(/\/Notifications/i);
    await expect(
      page.getByRole('heading', { name: 'Notifications' })
    ).toBeVisible();

    // Verify unread and total notification counts are displayed.
    await expect(page.locator('body')).toContainText(
      /\d+ unread\s+\d+ total/
    );

    // Verify notification entries are displayed.
   // Only select notification links inside the main page content.
const notificationLinks = page.locator(
  'main a[href^="/Notifications/Open/"]'
);

await expect(notificationLinks.first()).toBeVisible();
expect(await notificationLinks.count()).toBeGreaterThanOrEqual(12);

    // Verify the bulk-action controls are available.
    await expect(
      page.getByRole('button', { name: 'Mark All Read' })
    ).toBeVisible();

    await expect(
      page.getByRole('button', { name: 'Delete All' })
    ).toBeVisible();

    console.log(
      'NOTIFICATION LINKS FOUND:',
      await notificationLinks.count()
    );
  });

  test('NOT-002 - Navigate notification pages', async ({ page }) => {
    await loginAsAdmin(page);

    await page.goto('/Notifications');

    // Verify the first page.
    await expect(page.locator('body')).toContainText(
      /Page 1 of \d+/
    );

    // Navigate to page 2.
    await page.getByRole('link', { name: '2', exact: true }).click();

    await expect(page).toHaveURL(/\/Notifications\?page=2/);

    await expect(page.locator('body')).toContainText(
      /Page 2 of \d+/
    );

    console.log('PAGINATION URL:', page.url());
  });

});
