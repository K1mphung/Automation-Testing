import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class UserPage extends BasePage {
  readonly title: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByRole('heading').filter({ hasText: /user/i }).first();
  }

  async open(): Promise<void> {
    await this.goto('/user');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/user$/);
    await expect(this.page.locator('body')).toContainText(/user/i);
  }
}
