/** 学习习惯问卷题目 */
export interface Question {
  id: string;
  text: string;
  options: string[]; // 5 个选项，从 1 分到 5 分
}

/** 全部问卷题目 */
export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: '孩子每天花多少时间在课外学习上？',
    options: ['不到30分钟', '30分钟-1小时', '1-2小时', '2-3小时', '3小时以上'],
  },
  {
    id: 'q2',
    text: '孩子做作业时是否容易分心？',
    options: ['非常容易分心', '经常分心', '偶尔分心', '很少分心', '完全专注'],
  },
  {
    id: 'q3',
    text: '孩子是否有固定的学习计划？',
    options: ['完全没有', '偶尔有', '有时有', '经常有', '每天都有'],
  },
  {
    id: 'q4',
    text: '孩子遇到难题时通常怎么办？',
    options: ['直接放弃', '等老师讲', '问家长/同学', '先自己想再问人', '独立解决'],
  },
  {
    id: 'q5',
    text: '孩子课后是否主动复习当天学过的内容？',
    options: ['从不', '很少', '有时', '经常', '总是'],
  },
  {
    id: 'q6',
    text: '孩子对学习的兴趣如何？',
    options: ['毫无兴趣', '兴趣不大', '一般', '比较有兴趣', '非常感兴趣'],
  },
  {
    id: 'q7',
    text: '孩子的作息是否规律？',
    options: ['非常不规律', '不太规律', '一般', '比较规律', '非常规律'],
  },
  {
    id: 'q8',
    text: '孩子是否会提前预习新课内容？',
    options: ['从不', '很少', '有时', '经常', '总是'],
  },
  {
    id: 'q9',
    text: '孩子做作业的完成质量如何？',
    options: ['经常不完成', '勉强完成', '基本完成', '完成较好', '完成优秀'],
  },
  {
    id: 'q10',
    text: '孩子在考试前如何准备？',
    options: ['不准备', '临时抱佛脚', '提前1-2天复习', '提前一周复习', '持续复习'],
  },
];

/** 成绩等级标签 */
export const SCORE_LABELS: Record<number, string> = {
  1: '很差',
  2: '较差',
  3: '一般',
  4: '较好',
  5: '很好',
};

/** 综合等级映射 */
export const OVERALL_LEVEL_MAP: Record<string, string> = {
  excellent: '优秀',
  good: '良好',
  average: '一般',
  needs_improvement: '需加强',
};
