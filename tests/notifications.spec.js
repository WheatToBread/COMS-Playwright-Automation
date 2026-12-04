const { test, expect } = require('@playwright/test');
const { NotificationsPage } = require('../pages/NotificationsPage');
const { loginAsAdmin } = require('../utils/auth');

test.describe('Notifications Module', () => {
  let notificationsPage;

  test.beforeEach(async ({ page }) => {
    const loggedIn = await loginAsAdmin(page);
    test.skip(!loggedIn, 'Admin credentials are missing from .env');
    await expect(page).toHaveURL(/\/Dashboard\/Admin/i);
    notificationsPage = new NotificationsPage(page);
  });

  test('NOT-001 - View notification list', async () => {
    await notificationsPage.goto();

    await expect(notificationsPage.heading).toBeVisible();
    await expect(notificationsPage.unreadSummary).toContainText(/\d+ unread\s+\d+ total/);
    await expect(notificationsPage.notificationLinks).toHaveCount(12);
    await expect(notificationsPage.notificationLinks.first()).toBeVisible();
    await expect(notificationsPage.markAllReadButton).toBeVisible();
    await expect(notificationsPage.deleteAllButton).toBeVisible();
  });

  test('NOT-002 - Navigate to the second notification page', async () => {
    await notificationsPage.goto();
    await expect(notificationsPage.body).toContainText(/Page 1 of \d+/);

    await notificationsPage.goToPageTwo();

    await expect(notificationsPage.page.url()).toMatch(/\/Notifications\?page=2$/);
    await expect(notificationsPage.body).toContainText(/Page 2 of \d+/);
  });

  test('NOT-003 - Browser back returns to the first notification page', async () => {
    await notificationsPage.goto();
    await notificationsPage.goToPageTwo();
    await expect(notificationsPage.body).toContainText(/Page 2 of \d+/);

    await notificationsPage.goBack();

    await expect(notificationsPage.page).toHaveURL(/\/Notifications$/);
    await expect(notificationsPage.body).toContainText(/Page 1 of \d+/);
  });
});
