import type { StudentProfile, GradePhase } from '../types';

/** 根据年级段生成诊断报告的 Prompt */
export function buildDiagnosticPrompt(profile: StudentProfile): string {
  const phaseStrategies: Record<GradePhase, string> = {
    'primary-low': `该学生为小学1-2年级低年级学生，只需关注语文和数学两个科目。建议以趣味性、基础性为主，培养学习兴趣和习惯。任务时长建议15-25分钟。`,
    'primary-mid': `该学生为小学3-4年级中年级学生，科目包括语文、数学、英语和科学。需要关注基础知识的巩固，适当增加阅读量和练习量。任务时长建议20-30分钟。`,
    'primary-high': `该学生为小学5-6年级高年级学生，科目包括语文、数学、英语、科学和社会。需要关注升学衔接，增加思维训练和知识拓展。任务时长建议25-35分钟。`,
    'junior': `该学生为初中7-9年级学生，科目包括语文、数学、英语、科学（理化生）和社会（政史地）。需要关注学习方法、时间管理和应试技巧。任务时长建议30-45分钟。`,
  };

  const phaseStrategy = phaseStrategies[profile.gradePhase];

  const subjectScoresStr = profile.subjectScores
    .map((s) => `${s.subjectId}: ${s.score}分（1-5分制）`)
    .join('\n');

  const questionAnswersStr = profile.questionAnswers
    .map((q) => `题目${q.questionId}: ${q.answer}分（1-5分制）`)
    .join('\n');

  return `你是一位资深的K12教育专家，擅长根据学生的各科成绩自评和学习习惯问卷，生成专业的学习诊断报告和个性化学习计划。

${phaseStrategy}

学生信息：
- 姓名：${profile.childName}
- 年级段：${profile.gradePhase}
- 年级：${profile.gradeLevel}

各科成绩自评（1=很差，2=较差，3=一般，4=较好，5=很好）：
${subjectScoresStr}

学习习惯问卷（1-5分）：
${questionAnswersStr}

请根据以上信息，生成一份完整的诊断报告。你必须严格按照以下JSON格式返回，不要返回任何其他内容：

{
  "overallScore": 0-100的整数,
  "overallLevel": "优秀/良好/一般/需加强",
  "overallSummary": "100-200字的总评文字",
  "subjectAnalyses": [
    {
      "subjectId": "chinese",
      "score": 1-5,
      "level": "优秀/良好/一般/需加强",
      "summary": "一句话总评",
      "strengths": ["优势1", "优势2", "优势3"],
      "weaknesses": ["薄弱点1", "薄弱点2"],
      "suggestions": ["建议1", "建议2", "建议3"]
    }
  ],
  "keyWeaknesses": ["关键薄弱点1", "关键薄弱点2", "关键薄弱点3"],
  "keySuggestions": ["核心建议1", "核心建议2", "核心建议3"],
  "weeklyPlan": {
    "weekLabel": "第1周",
    "dailyTasks": [
      {
        "day": "周一/周二/.../周日",
        "subjectId": "chinese",
        "taskName": "任务名称",
        "duration": 时长分钟数,
        "description": "任务说明",
        "priority": "high/medium/low"
      }
    ],
    "totalMinutes": 本周总学习分钟数,
    "goals": ["本周目标1", "本周目标2", "本周目标3"]
  }
}

注意事项：
1. subjectAnalyses 数组必须包含该年级段的所有科目
2. 每科strengths至少2条，weaknesses至少2条，suggestions至少3条
3. weeklyPlan的dailyTasks每天至少安排1-2个任务，周一到周日都要有
4. 整体得分overallScore要综合考虑各科成绩和问卷回答
5. 优先针对薄弱科目安排高优先级任务
6. 所有文字使用中文`;
}

/** 根据报告生成后续周计划的 Prompt */
export function buildWeeklyPlanPrompt(
  reportJson: string,
  weekNumber: number,
): string {
  return `你是一位资深的K12教育专家。根据以下之前生成的诊断报告，为该学生生成第${weekNumber}周的学习计划。

之前的诊断报告：
${reportJson}

请生成第${weekNumber}周的学习计划，要求：
1. 在上一周计划基础上适当调整难度和内容
2. 优先针对薄弱科目加强训练
3. 保持优势科目的巩固
4. 每天至少1-2个任务

请严格按照以下JSON格式返回：
{
  "weekLabel": "第${weekNumber}周",
  "dailyTasks": [
    {
      "day": "周一/周二/.../周日",
      "subjectId": "科目ID",
      "taskName": "任务名称",
      "duration": 时长分钟数,
      "description": "任务说明",
      "priority": "high/medium/low"
    }
  ],
  "totalMinutes": 本周总学习分钟数,
  "goals": ["本周目标1", "本周目标2", "本周目标3"]
}`;
}
