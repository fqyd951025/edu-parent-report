import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { StudentProfile, GradeLevel, GradePhase, SubjectScore, QuestionAnswer } from '../types';
import { getGradePhase } from '../constants';
import * as storageService from '../services/storageService';

interface StudentState {
  /** 当前正在编辑的学生信息 */
  currentProfile: StudentProfile | null;
  /** 临时表单数据 */
  childName: string;
  gradeLevel: GradeLevel | null;
  subjectScores: SubjectScore[];
  questionAnswers: QuestionAnswer[];

  /** 设置孩子姓名 */
  setChildName: (name: string) => void;
  /** 设置年级 */
  setGradeLevel: (grade: GradeLevel) => void;
  /** 设置科目成绩 */
  setSubjectScores: (scores: SubjectScore[]) => void;
  /** 设置单个科目成绩 */
  setSubjectScore: (subjectId: string, score: number) => void;
  /** 设置问卷答案 */
  setQuestionAnswers: (answers: QuestionAnswer[]) => void;
  /** 设置单个问卷答案 */
  setQuestionAnswer: (questionId: string, answer: number) => void;
  /** 组装完整 StudentProfile 并保存 */
  buildProfile: () => StudentProfile;
  /** 重置表单 */
  resetForm: () => void;
  /** 加载已保存的 profile */
  loadProfile: (id: string) => void;
}

export const useStudentStore = create<StudentState>((set, get) => ({
  currentProfile: null,
  childName: '',
  gradeLevel: null,
  subjectScores: [],
  questionAnswers: [],

  setChildName: (name) => set({ childName: name }),

  setGradeLevel: (grade) => {
    set({ gradeLevel: grade });
  },

  setSubjectScores: (scores) => set({ subjectScores: scores }),

  setSubjectScore: (subjectId, score) => {
    const current = get().subjectScores;
    const index = current.findIndex((s) => s.subjectId === subjectId);
    const newScore: SubjectScore = {
      subjectId: subjectId as SubjectScore['subjectId'],
      score: score as SubjectScore['score'],
    };
    if (index >= 0) {
      const updated = [...current];
      updated[index] = newScore;
      set({ subjectScores: updated });
    } else {
      set({ subjectScores: [...current, newScore] });
    }
  },

  setQuestionAnswers: (answers) => set({ questionAnswers: answers }),

  setQuestionAnswer: (questionId, answer) => {
    const current = get().questionAnswers;
    const index = current.findIndex((q) => q.questionId === questionId);
    if (index >= 0) {
      const updated = [...current];
      updated[index] = { questionId, answer };
      set({ questionAnswers: updated });
    } else {
      set({ questionAnswers: [...current, { questionId, answer }] });
    }
  },

  buildProfile: () => {
    const state = get();
    const profile: StudentProfile = {
      id: state.currentProfile?.id || uuidv4(),
      childName: state.childName,
      gradeLevel: state.gradeLevel!,
      gradePhase: getGradePhase(state.gradeLevel!),
      subjectScores: state.subjectScores,
      questionAnswers: state.questionAnswers,
      createdAt: state.currentProfile?.createdAt || new Date().toISOString(),
    };
    storageService.saveStudentProfile(profile);
    set({ currentProfile: profile });
    return profile;
  },

  resetForm: () =>
    set({
      currentProfile: null,
      childName: '',
      gradeLevel: null,
      subjectScores: [],
      questionAnswers: [],
    }),

  loadProfile: (id) => {
    const profile = storageService.getStudentProfile(id);
    if (profile) {
      set({
        currentProfile: profile,
        childName: profile.childName,
        gradeLevel: profile.gradeLevel,
        subjectScores: profile.subjectScores,
        questionAnswers: profile.questionAnswers,
      });
    }
  },
}));
