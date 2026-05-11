import { expect, Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly homeLink: Locator;
  readonly registerLink: Locator;
  readonly loginLink: Locator;
  readonly logoutLink: Locator;
  readonly userLink: Locator;

  constructor(private readonly page: Page) {
    this.homeLink = page.getByRole('link', { name: /home/i });
    this.registerLink = page.getByRole('link', { name: /register/i });
    this.loginLink = page.getByRole('link', { name: /login/i });
    this.logoutLink = page.getByRole('link', { name: /logout/i });
    this.userLink = page.locator('a[href="/user"]');
  }

  async expectGuestMenu(): Promise<void> {
    await expect(this.registerLink).toBeVisible();
    await expect(this.loginLink).toBeVisible();
  }

  async expectLoggedInAs(username: string): Promise<void> {
    await expect(this.userLink).toContainText(username);
    await expect(this.logoutLink).toBeVisible();
  }

  async logoutIfLoggedIn(): Promise<void> {
    if (await this.logoutLink.isVisible().catch(() => false)) {
      await this.logoutLink.click();
      await expect(this.loginLink).toBeVisible();
    }
  }
}
