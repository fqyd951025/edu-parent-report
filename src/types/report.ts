import type { SubjectId, ScoreLevel } from './student';

/** 科目分析 */
export interface SubjectAnalysis {
  subjectId: SubjectId;
  score: ScoreLevel;
  level: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

/** 优先级 */
export type Priority = 'high' | 'medium' | 'low';

/** 每日任务 */
export interface DailyTask {
  day: string;
  subjectId: SubjectId;
  taskName: string;
  duration: number;
  description: string;
  priority: Priority;
}

/** 每周学习计划 */
export interface WeeklyPlan {
  weekLabel: string;
  dailyTasks: DailyTask[];
  totalMinutes: number;
  goals: string[];
}

/** 诊断报告 */
export interface DiagnosticReport {
  id: string;
  studentProfileId: string;
  generatedAt: string;
  overallScore: number;
  overallLevel: string;
  overallSummary: string;
  subjectAnalyses: SubjectAnalysis[];
  keyWeaknesses: string[];
  keySuggestions: string[];
  weeklyPlan: WeeklyPlan;
  isSample: boolean;
  sharedCount: number;
}

/** 历史报告条目 */
export interface ReportListItem {
  id: string;
  childName: string;
  gradeLevel: number;
  overallScore: number;
  overallLevel: string;
  generatedAt: string;
}
