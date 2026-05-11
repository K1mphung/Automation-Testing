import { ENV } from './env';
import { randomString } from './random';

export type Account = {
  username: string;
  password: string;
};

export function newUserAccount(): Account {
  return {
    username: randomString('auto_user'),
    password: ENV.defaultPassword,
  };
}

export const adminAccount: Account = {
  username: ENV.adminUsername,
  password: ENV.adminPassword,
};
