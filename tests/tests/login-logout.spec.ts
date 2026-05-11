import { test, expect } from '../../fixtures/ui.fixture';
import { adminAccount } from '../../utils/test-data';

test.describe('Đăng nhập / Đăng xuất', () => {
  test('TC-LOGIN-001: Admin đăng nhập thành công và vào trang User', async ({ loginPage, header, userPage }) => {
    await loginPage.open();
    await loginPage.loginWithAccount(adminAccount);

    await header.expectLoggedInAs(adminAccount.username);
    await userPage.expectLoaded();
  });

  test('TC-LOGIN-002: Hiển thị lỗi khi nhập sai mật khẩu', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(adminAccount.username, 'Wrong@12345');

    await loginPage.expectLoginError(/Incorrect Password/i);
  });

  test('TC-LOGIN-003: Đăng xuất thành công', async ({ loginPage, header }) => {
    await loginPage.open();
    await loginPage.loginWithAccount(adminAccount);

    await header.logoutLink.click();

    await expect(loginPage.title).toBeVisible();
    await header.expectGuestMenu();
  });
});
