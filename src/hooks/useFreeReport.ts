import { useCallback } from 'react';
import { canGenerateFreeReport, getFreeUsage } from '../services/storageService';
import { useAuthStore } from '../stores/useAuthStore';

interface UseFreeReportReturn {
  /** 是否可以生成免费报告 */
  canGenerate: boolean;
  /** 已使用次数 */
  usedCount: number;
  /** 刷新状态 */
  refresh: () => void;
}

/** 免费报告次数控制 hook */
export function useFreeReport(): UseFreeReportReturn {
  const authStore = useAuthStore();
  const usage = getFreeUsage();

  const canGenerate = authStore.hasSubscriptionAccess() || canGenerateFreeReport();

  const refresh = useCallback(() => {
    // 触发 authStore 重新检查
    authStore.refreshAuth();
  }, [authStore]);

  return {
    canGenerate,
    usedCount: usage.usedCount,
    refresh,
  };
}
