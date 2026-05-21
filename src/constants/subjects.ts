import type { SubjectId } from '../types';

/** 科目配置 */
export interface SubjectConfig {
  id: SubjectId;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
}

/** 全部科目配置列表 */
export const SUBJECTS: SubjectConfig[] = [
  { id: 'chinese', name: '语文', icon: '📖', color: '#EF4444', bgColor: '#FEE2E2' },
  { id: 'math', name: '数学', icon: '🔢', color: '#3B82F6', bgColor: '#DBEAFE' },
  { id: 'english', name: '英语', icon: '🌐', color: '#8B5CF6', bgColor: '#EDE9FE' },
  { id: 'science', name: '科学', icon: '🔬', color: '#10B981', bgColor: '#D1FAE5' },
  { id: 'social', name: '社会', icon: '🌍', color: '#F59E0B', bgColor: '#FEF3C7' },
];

/** 小学1-2年级只显示语文和数学 */
export const PRIMARY_LOW_SUBJECTS: SubjectConfig[] = SUBJECTS.filter(
  (s) => s.id === 'chinese' || s.id === 'math',
);

/** 根据科目 ID 获取配置 */
export function getSubjectConfig(id: SubjectId): SubjectConfig {
  const config = SUBJECTS.find((s) => s.id === id);
  if (!config) {
    throw new Error(`Unknown subject id: ${id}`);
  }
  return config;
}
