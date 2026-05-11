import { test, expect } from '../../fixtures/ui.fixture';
import { adminAccount, newUserAccount } from '../../utils/test-data';

test.describe('Phân quyền', () => {
  test('TC-AUTHZ-001: Guest bị chuyển về login khi truy cập trang /user', async ({ page, userPage, loginPage }) => {
    await userPage.open();

    await expect(loginPage.title).toBeVisible();
    await expect(page).toHaveURL(/\/login\?returnURL=%2Fuser|\/login\?returnURL=\/user/);
  });

  test('TC-AUTHZ-002: User thường được comment nhưng không thấy nút xóa comment', async ({ registerPage, loginPage, articlePage, header }) => {
    const account = newUserAccount();
    const comment = `Auto comment ${account.username}`;

    await registerPage.open();
    await registerPage.register(account.username, account.password);
    await loginPage.loginWithAccount(account);
    await header.expectLoggedInAs(account.username);

    await articlePage.open(1);
    await articlePage.expectCommentFormVisible();
    await articlePage.addComment(comment);
    await articlePage.expectCommentVisible(comment);
    await articlePage.expectDeleteButtonsHidden();
  });

  test('TC-AUTHZ-003: Admin thấy quyền quản trị và nút xóa comment', async ({ loginPage, articlePage, header }) => {
    await loginPage.open();
    await loginPage.loginWithAccount(adminAccount);
    await header.expectLoggedInAs(adminAccount.username);

    await articlePage.open(1);
    await articlePage.expectCommentFormVisible();
    await articlePage.expectDeleteButtonsVisible();
  });
});
