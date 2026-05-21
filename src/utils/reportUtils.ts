import type { DiagnosticReport, SubjectAnalysis, ReportListItem } from '../types';
import { getSubjectConfig } from '../constants';

/** 根据分数获取等级标签 */
export function getScoreLevel(score: number): string {
  if (score >= 5) return '优秀';
  if (score >= 4) return '良好';
  if (score >= 3) return '一般';
  if (score >= 2) return '需加强';
  return '待提升';
}

/** 根据综合分数获取等级标签 */
export function getOverallLevel(score: number): string {
  if (score >= 90) return '优秀';
  if (score >= 75) return '良好';
  if (score >= 60) return '一般';
  if (score >= 40) return '需加强';
  return '待提升';
}

/** 获取科目颜色 */
export function getSubjectColor(subjectId: string): string {
  try {
    return getSubjectConfig(subjectId as DiagnosticReport['subjectAnalyses'][0]['subjectId']).color;
  } catch {
    return '#6B7280';
  }
}

/** 获取科目背景色 */
export function getSubjectBgColor(subjectId: string): string {
  try {
    return getSubjectConfig(subjectId as DiagnosticReport['subjectAnalyses'][0]['subjectId']).bgColor;
  } catch {
    return '#F3F4F6';
  }
}

/** 获取优先级颜色 */
export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'high':
      return '#EF4444';
    case 'medium':
      return '#F59E0B';
    case 'low':
      return '#10B981';
    default:
      return '#6B7280';
  }
}

/** 获取优先级标签 */
export function getPriorityLabel(priority: string): string {
  switch (priority) {
    case 'high':
      return '重要';
    case 'medium':
      return '中等';
    case 'low':
      return '日常';
    default:
      return '未知';
  }
}

/** 按天分组每日任务 */
export function groupTasksByDay(
  dailyTasks: DiagnosticReport['weeklyPlan']['dailyTasks'],
): Record<string, DiagnosticReport['weeklyPlan']['dailyTasks']> {
  const grouped: Record<string, DiagnosticReport['weeklyPlan']['dailyTasks']> = {};
  const dayOrder = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

  for (const day of dayOrder) {
    const tasks = dailyTasks.filter((t) => t.day === day);
    if (tasks.length > 0) {
      grouped[day] = tasks;
    }
  }

  return grouped;
}

/** 计算科目均衡度（标准差的反向指标） */
export function calcBalanceScore(analyses: SubjectAnalysis[]): number {
  if (analyses.length === 0) return 0;
  const scores = analyses.map((a) => a.score);
  const mean = scores.reduce((s, v) => s + v, 0) / scores.length;
  const variance = scores.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / scores.length;
  const stdDev = Math.sqrt(variance);
  // 标准差最大约2，将其映射到0-100分
  const balanceScore = Math.max(0, Math.round(100 - stdDev * 40));
  return balanceScore;
}

/** 将报告转换为列表项 */
export function reportToListItem(report: DiagnosticReport): ReportListItem {
  return {
    id: report.id,
    childName: '',
    gradeLevel: 0,
    overallScore: report.overallScore,
    overallLevel: report.overallLevel,
    generatedAt: report.generatedAt,
  };
}
