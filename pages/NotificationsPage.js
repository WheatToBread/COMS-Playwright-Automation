
class NotificationsPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    // Actual navigation will be added
    // after inspecting the COMS interface.
  }

  async markAllAsRead() {
    await this.page.getByRole('button', {
      name: /mark all read/i
    }).click();
  }

  async deleteAll() {
    await this.page.getByRole('button', {
      name: /delete all/i
    }).click();
  }
}

module.exports = { NotificationsPage };
