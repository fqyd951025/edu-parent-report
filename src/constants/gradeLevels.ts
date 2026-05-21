import type { SubjectId, GradePhase, GradeLevel } from '../types';

/** 年级段配置 */
export interface GradePhaseConfig {
  phase: GradePhase;
  label: string;
  grades: GradeLevel[];
  subjects: SubjectId[];
}

/** 年级段配置列表 */
export const GRADE_PHASES: GradePhaseConfig[] = [
  {
    phase: 'primary-low',
    label: '小学低年级（1-2年级）',
    grades: [1, 2],
    subjects: ['chinese', 'math'],
  },
  {
    phase: 'primary-mid',
    label: '小学中年级（3-4年级）',
    grades: [3, 4],
    subjects: ['chinese', 'math', 'english', 'science'],
  },
  {
    phase: 'primary-high',
    label: '小学高年级（5-6年级）',
    grades: [5, 6],
    subjects: ['chinese', 'math', 'english', 'science', 'social'],
  },
  {
    phase: 'junior',
    label: '初中（7-9年级）',
    grades: [7, 8, 9],
    subjects: ['chinese', 'math', 'english', 'science', 'social'],
  },
];

/** 年级选项 */
export const GRADE_OPTIONS: { value: GradeLevel; label: string }[] = [
  { value: 1, label: '一年级' },
  { value: 2, label: '二年级' },
  { value: 3, label: '三年级' },
  { value: 4, label: '四年级' },
  { value: 5, label: '五年级' },
  { value: 6, label: '六年级' },
  { value: 7, label: '初一' },
  { value: 8, label: '初二' },
  { value: 9, label: '初三' },
];

/** 根据年级获取年级段 */
export function getGradePhase(grade: GradeLevel): GradePhase {
  const config = GRADE_PHASES.find((gp) => gp.grades.includes(grade));
  if (!config) {
    throw new Error(`Unknown grade: ${grade}`);
  }
  return config.phase;
}

/** 根据年级段获取可用科目 */
export function getSubjectsForPhase(phase: GradePhase): SubjectId[] {
  const config = GRADE_PHASES.find((gp) => gp.phase === phase);
  if (!config) {
    throw new Error(`Unknown phase: ${phase}`);
  }
  return config.subjects;
}
