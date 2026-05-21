/** 年级段 */
export type GradePhase = 'primary-low' | 'primary-mid' | 'primary-high' | 'junior';

/** 年级 1-9 */
export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

/** 成绩自评等级 1-5 */
export type ScoreLevel = 1 | 2 | 3 | 4 | 5;

/** 科目枚举 */
export type SubjectId = 'chinese' | 'math' | 'english' | 'science' | 'social';

/** 各科成绩自评 */
export interface SubjectScore {
  subjectId: SubjectId;
  score: ScoreLevel;
}

/** 问卷答案 */
export interface QuestionAnswer {
  questionId: string;
  answer: number;
}

/** 学生信息表单 */
export interface StudentProfile {
  id: string;
  childName: string;
  gradeLevel: GradeLevel;
  gradePhase: GradePhase;
  subjectScores: SubjectScore[];
  questionAnswers: QuestionAnswer[];
  createdAt: string;
}
