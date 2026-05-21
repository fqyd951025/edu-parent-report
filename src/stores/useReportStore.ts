import { create } from 'zustand';
import type { DiagnosticReport, ReportListItem } from '../types';
import { SAMPLE_REPORTS } from '../constants';
import * as storageService from '../services/storageService';

interface ReportState {
  /** 当前查看的报告 */
  currentReport: DiagnosticReport | null;
  /** 报告列表 */
  reportList: ReportListItem[];
  /** 是否正在生成报告 */
  isGenerating: boolean;
  /** 生成错误信息 */
  generateError: string | null;

  /** 加载报告 */
  loadReport: (id: string) => void;
  /** 加载示范报告 */
  loadSampleReport: (index: number) => void;
  /** 保存报告 */
  saveReport: (report: DiagnosticReport) => void;
  /** 刷新报告列表 */
  refreshReportList: () => void;
  /** 删除报告 */
  deleteReport: (id: string) => void;
  /** 设置生成状态 */
  setGenerating: (generating: boolean) => void;
  /** 设置生成错误 */
  setGenerateError: (error: string | null) => void;
  /** 增加分享次数 */
  incrementSharedCount: (id: string) => void;
}

export const useReportStore = create<ReportState>((set, get) => ({
  currentReport: null,
  reportList: [],
  isGenerating: false,
  generateError: null,

  loadReport: (id) => {
    const report = storageService.getReport(id);
    set({ currentReport: report });
  },

  loadSampleReport: (index) => {
    if (index >= 0 && index < SAMPLE_REPORTS.length) {
      set({ currentReport: SAMPLE_REPORTS[index] });
    }
  },

  saveReport: (report) => {
    storageService.saveReport(report);
    storageService.incrementFreeUsage();
    set({ currentReport: report });
    get().refreshReportList();
  },

  refreshReportList: () => {
    const list = storageService.getReportList();
    set({ reportList: list });
  },

  deleteReport: (id) => {
    storageService.deleteReport(id);
    const current = get().currentReport;
    if (current?.id === id) {
      set({ currentReport: null });
    }
    get().refreshReportList();
  },

  setGenerating: (generating) => set({ isGenerating: generating, generateError: null }),

  setGenerateError: (error) => set({ generateError: error, isGenerating: false }),

  incrementSharedCount: (id) => {
    const report = storageService.getReport(id);
    if (report) {
      report.sharedCount += 1;
      storageService.saveReport(report);
      if (get().currentReport?.id === id) {
        set({ currentReport: { ...report } });
      }
    }
  },
}));
