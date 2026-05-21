import { create } from 'zustand';
import type { User, Subscription } from '../types';
import * as authService from '../services/authService';
import * as storageService from '../services/storageService';

interface AuthState {
  /** 当前用户 */
  user: User | null;
  /** 订阅信息 */
  subscription: Subscription | null;
  /** 是否已登录 */
  isLoggedIn: boolean;

  /** 登录 */
  login: (phone: string, code: string) => Promise<void>;
  /** 登出 */
  logout: () => void;
  /** 刷新用户状态 */
  refreshAuth: () => void;
  /** 模拟订阅 */
  simulateSubscribe: () => void;
  /** 检查是否有订阅权限 */
  hasSubscriptionAccess: () => boolean;
  /** 检查是否可以生成报告 */
  canGenerateReport: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: authService.getCurrentUser(),
  subscription: storageService.getSubscription(),
  isLoggedIn: authService.isLoggedIn(),

  login: async (phone, code) => {
    const user = await authService.loginWithPhone(phone, code);
    set({ user, isLoggedIn: true });
  },

  logout: () => {
    authService.logout();
    set({ user: null, subscription: null, isLoggedIn: false });
  },

  refreshAuth: () => {
    const user = authService.getCurrentUser();
    const subscription = storageService.getSubscription();
    set({
      user,
      subscription,
      isLoggedIn: user !== null,
    });
  },

  simulateSubscribe: () => {
    const user = get().user;
    if (!user) return;

    const subscription: Subscription = {
      userId: user.id,
      status: 'active',
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      plan: 'monthly',
    };
    storageService.saveSubscription(subscription);
    set({ subscription });
  },

  hasSubscriptionAccess: () => {
    const sub = get().subscription;
    if (!sub) return false;
    if (sub.status === 'active') return true;
    if (sub.status === 'expired') return false;
    return false;
  },

  canGenerateReport: () => {
    const state = get();
    // 已订阅用户可以无限生成
    if (state.hasSubscriptionAccess()) return true;
    // 未登录用户检查免费次数
    return storageService.canGenerateFreeReport();
  },
}));
