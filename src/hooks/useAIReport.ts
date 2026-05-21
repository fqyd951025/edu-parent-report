import { useState, useCallback } from 'react';
import type { StudentProfile, DiagnosticReport } from '../types';
import { generateReport } from '../services/aiService';
import { useReportStore } from '../stores/useReportStore';
import { useAuthStore } from '../stores/useAuthStore';

interface UseAIReportReturn {
  /** 生成报告 */
  generate: (profile: StudentProfile) => Promise<DiagnosticReport | null>;
  /** 是否正在生成 */
  isGenerating: boolean;
  /** 错误信息 */
  error: string | null;
  /** 清除错误 */
  clearError: () => void;
}

/** AI 报告生成 hook */
export function useAIReport(): UseAIReportReturn {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const reportStore = useReportStore();
  const authStore = useAuthStore();

  const generate = useCallback(
    async (profile: StudentProfile): Promise<DiagnosticReport | null> => {
      // 检查是否可以生成报告
      if (!authStore.canGenerateReport()) {
        setError('免费报告次数已用完，请订阅后再生成');
        return null;
      }

      setIsGenerating(true);
      setError(null);
      reportStore.setGenerating(true);

      try {
        const report = await generateReport(profile);
        reportStore.saveReport(report);
        reportStore.setGenerating(false);
        setIsGenerating(false);
        return report;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : '报告生成失败，请稍后重试';
        setError(message);
        reportStore.setGenerateError(message);
        setIsGenerating(false);
        return null;
      }
    },
    [authStore, reportStore],
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return { generate, isGenerating, error, clearError };
}
