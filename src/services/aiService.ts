import { v4 as uuidv4 } from 'uuid';
import type { StudentProfile, DiagnosticReport, WeeklyPlan } from '../types';
import { buildDiagnosticPrompt, buildWeeklyPlanPrompt } from './promptTemplates';

const API_URL = import.meta.env.VITE_LLM_API_URL || 'https://api.deepseek.com/v1/chat/completions';
const API_KEY = import.meta.env.VITE_LLM_API_KEY || '';
const MODEL = import.meta.env.VITE_LLM_MODEL || 'deepseek-chat';
const TIMEOUT_MS = 30000;
const MAX_RETRIES = 1;

/** 调用 LLM API 获取响应 */
async function callLLM(prompt: string, retryCount: number = 0): Promise<string> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: 'system',
            content: '你是一位专业的K12教育诊断专家。请始终以纯JSON格式回复，不要添加markdown代码块标记或其他额外文字。',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 4096,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`LLM API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('LLM API returned empty content');
    }

    return content;
  } catch (error: unknown) {
    clearTimeout(timeoutId);

    if (retryCount < MAX_RETRIES) {
      return callLLM(prompt, retryCount + 1);
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('AI 请求超时，请稍后重试');
    }

    throw error;
  }
}

/** 解析 LLM 返回的 JSON 内容 */
function parseLLMJson<T>(content: string): T {
  // 尝试去除可能的 markdown 代码块标记
  let cleaned = content.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.slice(7);
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.slice(3);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.slice(0, -3);
  }
  cleaned = cleaned.trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    throw new Error('AI 返回的数据格式异常，请重新生成');
  }
}

/** 生成诊断报告 */
export async function generateReport(profile: StudentProfile): Promise<DiagnosticReport> {
  const prompt = buildDiagnosticPrompt(profile);
  const content = await callLLM(prompt);
  const parsed = parseLLMJson<Record<string, unknown>>(content);

  const report: DiagnosticReport = {
    id: uuidv4(),
    studentProfileId: profile.id,
    generatedAt: new Date().toISOString(),
    overallScore: Number(parsed.overallScore) || 0,
    overallLevel: String(parsed.overallLevel || '一般'),
    overallSummary: String(parsed.overallSummary || ''),
    subjectAnalyses: Array.isArray(parsed.subjectAnalyses)
      ? (parsed.subjectAnalyses as DiagnosticReport['subjectAnalyses'])
      : [],
    keyWeaknesses: Array.isArray(parsed.keyWeaknesses)
      ? (parsed.keyWeaknesses as string[])
      : [],
    keySuggestions: Array.isArray(parsed.keySuggestions)
      ? (parsed.keySuggestions as string[])
      : [],
    weeklyPlan: (parsed.weeklyPlan as WeeklyPlan) || {
      weekLabel: '第1周',
      dailyTasks: [],
      totalMinutes: 0,
      goals: [],
    },
    isSample: false,
    sharedCount: 0,
  };

  return report;
}

/** 生成每周学习计划 */
export async function generateWeeklyPlan(
  report: DiagnosticReport,
  weekNumber: number,
): Promise<WeeklyPlan> {
  const reportJson = JSON.stringify(report, null, 2);
  const prompt = buildWeeklyPlanPrompt(reportJson, weekNumber);
  const content = await callLLM(prompt);
  const parsed = parseLLMJson<WeeklyPlan>(content);

  return {
    weekLabel: parsed.weekLabel || `第${weekNumber}周`,
    dailyTasks: Array.isArray(parsed.dailyTasks) ? parsed.dailyTasks : [],
    totalMinutes: Number(parsed.totalMinutes) || 0,
    goals: Array.isArray(parsed.goals) ? parsed.goals : [],
  };
}
