import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  readonly title: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByText('Register Form');
    this.usernameInput = page.locator("//input[@id='username']");
    this.passwordInput = page.locator("//input[@id='password']");
    this.confirmPasswordInput = page.locator("//input[@id='confirm_password']");
    this.registerButton = page.locator("//button[@id='register']");
    this.errorMessage = page.locator("//p[contains(text(), 'You have registered, now please login')]");
  }

  async open(): Promise<void> {
    await this.goto('/register');
    await expect(this.title).toBeVisible();
  }

  async register(username: string, password: string, confirmPassword = password): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);
    await this.registerButton.click();
  }

  async expectValidationMessage(input: Locator, message: string | RegExp): Promise<void> {
    const actualMessage = await input.evaluate(
      (el: HTMLInputElement) => el.validationMessage
    );

    expect(actualMessage).toMatch(message);
  }

  async expectRegisterError(message: string | RegExp): Promise<void> {
    await expect(this.errorMessage).toContainText(message);
  }

}
