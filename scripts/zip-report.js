const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const reportDir = path.resolve('playwright-report');
const output = path.resolve('playwright-report.zip');

if (!fs.existsSync(reportDir)) {
  console.error('Không tìm thấy thư mục playwright-report. Hãy chạy test trước.');
  process.exit(1);
}

if (fs.existsSync(output)) fs.rmSync(output, { force: true });

try {
  execFileSync('zip', ['-qr', output, 'playwright-report', 'test-results'], { stdio: 'inherit' });
} catch (error) {
  console.error('Không zip được report. Trên Windows có thể dùng: Compress-Archive -Path playwright-report/* -DestinationPath playwright-report.zip -Force');
  process.exit(1);
}

console.log(`Đã tạo: ${output}`);
