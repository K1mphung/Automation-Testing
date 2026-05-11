import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Account } from '../utils/test-data';

export class LoginPage extends BasePage {
  readonly title: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByText('Login Form');
    this.usernameInput = page.locator("//input[@id='username']");
    this.passwordInput = page.locator("//input[@id='password']");
    this.rememberMeCheckbox = page.locator("//input[@id='checkbox']");
    this.loginButton = page.locator("//button[@id='login']");
    this.errorMessage = page.locator("//p[contains(text(), 'Incorrect Password')]");
  }

  async open(): Promise<void> {
    await this.goto('/login');
    await expect(this.title).toBeVisible();
  }

  async login(username: string, password: string, rememberMe = false): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    if (rememberMe) {
      await this.rememberMeCheckbox.check();
    }
    await this.loginButton.click();
  }

  async loginWithAccount(account: Account, rememberMe = false): Promise<void> {
    await this.login(account.username, account.password, rememberMe);
  }

  async expectLoginError(message: string | RegExp): Promise<void> {
    await expect(this.errorMessage).toContainText(message);
  }
}
