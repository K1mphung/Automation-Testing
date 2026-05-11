import { test as base } from '@playwright/test';
import { ArticlePage } from '../pages/ArticlePage';
import { HeaderComponent } from '../pages/components/HeaderComponent';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { UserPage } from '../pages/UserPage';

type UiFixtures = {
  articlePage: ArticlePage;
  header: HeaderComponent;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  userPage: UserPage;
};

export const test = base.extend<UiFixtures>({
  articlePage: async ({ page }, use) => use(new ArticlePage(page)),
  header: async ({ page }, use) => use(new HeaderComponent(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  registerPage: async ({ page }, use) => use(new RegisterPage(page)),
  userPage: async ({ page }, use) => use(new UserPage(page)),
});

export { expect } from '@playwright/test';
