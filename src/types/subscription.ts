/** 用户 */
export interface User {
  id: string;
  phone: string;
  nickname: string;
  createdAt: string;
}

/** 订阅状态 */
export interface Subscription {
  userId: string;
  status: 'free' | 'active' | 'expired';
  expiresAt: string | null;
  plan: 'none' | 'monthly';
}

/** 免费报告使用记录 */
export interface FreeReportUsage {
  deviceId: string;
  usedCount: number;
  lastUsedAt: string;
}
