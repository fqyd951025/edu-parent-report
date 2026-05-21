import { v4 as uuidv4 } from 'uuid';
import type { User } from '../types';
import { readStorage, writeStorage } from './storageService';

const PREFIX = 'qr_';
const USER_KEY = `${PREFIX}user`;

/** 手机号登录（MVP 模拟：任何验证码都能登录） */
export async function loginWithPhone(phone: string, _code: string): Promise<User> {
  // MVP 阶段：任何验证码都能登录
  if (!phone || phone.length < 11) {
    throw new Error('请输入正确的手机号');
  }

  const user: User = {
    id: uuidv4(),
    phone,
    nickname: `用户${phone.slice(-4)}`,
    createdAt: new Date().toISOString(),
  };

  writeStorage(USER_KEY, user);
  return user;
}

/** 获取当前用户 */
export function getCurrentUser(): User | null {
  return readStorage<User | null>(USER_KEY, null);
}

/** 登出 */
export function logout(): void {
  localStorage.removeItem(USER_KEY);
}

/** 是否已登录 */
export function isLoggedIn(): boolean {
  return getCurrentUser() !== null;
}
