import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ArticlePage extends BasePage {
  readonly commentInput: Locator;
  readonly postButton: Locator;
  readonly deleteCommentButtons: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.commentInput = page.locator('textarea[name="comment"]');
    this.postButton = page.getByRole('button', { name: /^post$/i });
    this.deleteCommentButtons = page.locator('.delete-comment');
    this.errorMessage = page.locator('.text-danger');
  }

  async open(articleId = 1): Promise<void> {
    await this.goto(`/articles/${articleId}`);
    await expect(this.page.locator('h2')).toBeVisible();
  }

  async addComment(content: string): Promise<void> {
    await this.commentInput.fill(content);
    await this.postButton.click();
  }

  async expectCommentFormVisible(): Promise<void> {
    await expect(this.commentInput).toBeVisible();
    await expect(this.postButton).toBeVisible();
  }

  async expectCommentFormHidden(): Promise<void> {
    await expect(this.commentInput).toBeHidden();
    await expect(this.postButton).toBeHidden();
  }

  async expectCommentVisible(content: string): Promise<void> {
    await expect(this.page.locator('body')).toContainText(content);
  }

  async expectDeleteButtonsVisible(): Promise<void> {
    await expect(this.deleteCommentButtons.first()).toBeVisible();
  }

  async expectDeleteButtonsHidden(): Promise<void> {
    await expect(this.deleteCommentButtons).toHaveCount(0);
  }
}
