class NotificationsPage {
  constructor(page) {
    this.page = page;
  }

  get body() {
    return this.page.locator('body');
  }

  get heading() {
    return this.page.getByRole('heading', { name: 'Notifications' });
  }

  get unreadSummary() {
    return this.body;
  }

  get notificationLinks() {
    return this.page.locator('main a[href^="/Notifications/Open/"]');
  }

  get markAllReadButton() {
    return this.page.getByRole('button', { name: 'Mark All Read' });
  }

  get deleteAllButton() {
    return this.page.getByRole('button', { name: 'Delete All' });
  }

  get pageTwoLink() {
    return this.page.getByRole('link', { name: '2', exact: true });
  }

  async goto() {
    await this.page.goto('/Notifications');
  }

  async goToPageTwo() {
    await this.pageTwoLink.click();
  }

  async goBack() {
    await this.page.goBack();
  }
}

module.exports = { NotificationsPage };
