import * as path from 'path';
import dotenv from 'dotenv';

const targetEnv = process.env.TEST_ENV || 'dev';
const envFilePath = path.resolve(process.cwd(), 'config', 'env', `.env.${targetEnv}`);

dotenv.config({ path: envFilePath, override: false });

function getEnv(name: string, fallback = ''): string {
  return process.env[name] ?? fallback;
}

export const ENV = {
  testEnv: targetEnv,
  baseUrl: getEnv('BASE_URL', 'http://localhost:3000'),
  headless: getEnv('HEADLESS', 'true') === 'true',
  adminUsername: getEnv('ADMIN_USERNAME', 'admin'),
  adminPassword: getEnv('ADMIN_PASSWORD', 'Admin@123'),
  defaultPassword: getEnv('DEFAULT_PASSWORD', 'User@12345'),
};
