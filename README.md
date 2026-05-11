# Playwright Automation Framework - kcpm-nodejs2

Framework này dùng **Playwright + TypeScript + Page Object Model** để auto test 3 nhóm chức năng chính của website `kcpm-nodejs2`:

- Đăng ký tài khoản
- Đăng nhập / đăng xuất
- Phân quyền guest, user thường, admin

## 1. Cấu trúc framework

```text
playwright-framework/
├─ config/env/              # Cấu hình môi trường
│  ├─ .env.dev
│  ├─ .env.stg
│  └─ .env.prod
├─ data/                    # Test data tĩnh
├─ fixtures/                # Inject page objects vào test
├─ pages/                   # Page Object Model
│  ├─ components/
│  │  └─ HeaderComponent.ts
│  ├─ ArticlePage.ts
│  ├─ BasePage.ts
│  ├─ LoginPage.ts
│  ├─ RegisterPage.ts
│  └─ UserPage.ts
├─ scripts/
│  └─ zip-report.js
├─ tests/
│  ├─ auth/
│  │  ├─ login.spec.ts
│  │  └─ register.spec.ts
│  └─ authorization/
│     └─ authorization.spec.ts
├─ utils/
│  ├─ env.ts
│  ├─ random.ts
│  └─ test-data.ts
├─ playwright.config.ts
├─ package.json
└─ README.md
```

## 2. Chuẩn bị app cần test

Chạy website `kcpm-nodejs2` trước khi chạy automation.

```bash
cd kcpm-nodejs2
npm install
npm start
```

Website mặc định chạy tại:

```text
http://localhost:3000
```

Nếu database chưa có bảng/data, mở URL sau một lần để cài dữ liệu mẫu:

```text
http://localhost:3000/install
```

Tài khoản admin mặc định của app:

```text
Username: admin
Password: Admin@123
```

## 3. Cấu hình môi trường test

File mặc định: `config/env/.env.dev`

```env
BASE_URL=http://localhost:3000
ADMIN_USERNAME=admin
ADMIN_PASSWORD=Admin@123
DEFAULT_PASSWORD=User@12345
HEADLESS=true
```

Có thể đổi môi trường bằng biến `TEST_ENV`:

```bash
TEST_ENV=stg npm test
TEST_ENV=prod npm test
```

Trên Windows PowerShell:

```powershell
$env:TEST_ENV="stg"; npm test
```

## 4. Cài framework automation

```bash
cd playwright-framework
npm install
npx playwright install
```

## 5. Lệnh chạy test

Chạy toàn bộ test:

```bash
npm test
```

Chạy nhóm đăng ký + đăng nhập:

```bash
npm run test:auth
```

Chạy riêng đăng ký:

```bash
npm run test:register
```

Chạy riêng đăng nhập:

```bash
npm run test:login
```

Chạy riêng phân quyền:

```bash
npm run test:authorization
```

Chạy riêng Chromium:

```bash
npm run test:chromium
```

Chạy có mở browser:

```bash
npm run test:headed
```

Debug test:

```bash
npm run test:debug
```

## 6. Report

Framework xuất 3 loại report/output:

```text
playwright-report/              HTML report
 test-results/junit-report.xml  JUnit report
 test-results/test-results.json JSON report
```

Mở HTML report:

```bash
npm run report
```

Nén report để nộp/chia sẻ:

```bash
npm run report:zip
```

## 7. Test cases đã auto

### Đăng ký tài khoản

- `TC-REG-001`: Đăng ký thành công với tài khoản hợp lệ, sau đó login bằng tài khoản vừa tạo.
- `TC-REG-002`: Không cho đăng ký khi confirm password không khớp.
- `TC-REG-003`: Không cho đăng ký khi username rỗng.

### Đăng nhập / đăng xuất

- `TC-LOGIN-001`: Admin đăng nhập thành công và vào trang User.
- `TC-LOGIN-002`: Hiển thị lỗi khi nhập sai mật khẩu.
- `TC-LOGIN-003`: Đăng xuất thành công.

### Phân quyền

- `TC-AUTHZ-001`: Guest truy cập `/user` thì bị chuyển về login.
- `TC-AUTHZ-002`: User thường được thêm comment nhưng không thấy nút xóa comment.
- `TC-AUTHZ-003`: Admin thấy quyền quản trị và nút xóa comment.

## 8. Lưu ý

- Trước khi chạy test phân quyền admin, nên đảm bảo database đã seed dữ liệu bằng `/install`.
- Test đăng ký dùng username random để tránh trùng dữ liệu.
- Nếu muốn chạy headless false, sửa `HEADLESS=false` trong file env hoặc truyền biến môi trường.
