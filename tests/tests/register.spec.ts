import { test, expect } from '../../fixtures/ui.fixture';
import { newUserAccount } from '../../utils/test-data';

test.describe('Đăng ký tài khoản', () => {
  test('TC-REG-001: Đăng ký thành công với tài khoản hợp lệ', async ({ registerPage, loginPage, header }) => {
    const account = newUserAccount();

    await test.step('Mở trang đăng ký', async () => {
      await registerPage.open();
    });

    await test.step('Nhập thông tin hợp lệ và submit', async () => {
      await registerPage.register(account.username, account.password);
    });

    await test.step('Hệ thống chuyển sang trang login và hiển thị thông báo đăng ký thành công', async () => {
      await expect(loginPage.title).toBeVisible();
      await registerPage.expectRegisterError(/registered|please login/i);
    });

    await test.step('Đăng nhập bằng tài khoản vừa tạo', async () => {
      await loginPage.loginWithAccount(account);
      await header.expectLoggedInAs(account.username);
    });
  });

  test('TC-REG-002: Không cho đăng ký khi xác nhận mật khẩu không khớp', async ({ registerPage }) => {
    const account = newUserAccount();

    await registerPage.open();
    await registerPage.register(account.username, account.password, 'Wrong@12345');

    await registerPage.expectValidationMessage(registerPage.confirmPasswordInput, /Please enter the same Password as above/);
  });

  test('TC-REG-003: Không cho đăng ký khi username rỗng', async ({ registerPage }) => {
    await registerPage.open();
    await registerPage.register('', 'User@12345');

    await registerPage.expectValidationMessage(registerPage.usernameInput, /Please fill out this field\.|Fill out this field/);
  });
});
