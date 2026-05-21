import { v4 as uuidv4 } from 'uuid';
import type {
  StudentProfile,
  DiagnosticReport,
  ReportListItem,
  FreeReportUsage,
  Subscription,
} from '../types';

const PREFIX = 'qr_';
const KEYS = {
  profiles: `${PREFIX}profiles`,
  reports: `${PREFIX}reports`,
  freeUsage: `${PREFIX}free_usage`,
  subscription: `${PREFIX}subscription`,
  user: `${PREFIX}user`,
  deviceId: `${PREFIX}device_id`,
};

const MAX_REPORTS = 50;

/** 读取 localStorage */
export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** 写入 localStorage */
export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('localStorage write failed:', e);
  }
}

/** 获取或创建设备 ID */
export function getDeviceId(): string {
  let deviceId = localStorage.getItem(KEYS.deviceId);
  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem(KEYS.deviceId, deviceId);
  }
  return deviceId;
}

// ===== 学生信息 =====

/** 保存学生信息 */
export function saveStudentProfile(profile: StudentProfile): void {
  const profiles = readStorage<StudentProfile[]>(KEYS.profiles, []);
  const index = profiles.findIndex((p) => p.id === profile.id);
  if (index >= 0) {
    profiles[index] = profile;
  } else {
    profiles.push(profile);
  }
  writeStorage(KEYS.profiles, profiles);
}

/** 获取学生信息 */
export function getStudentProfile(id: string): StudentProfile | null {
  const profiles = readStorage<StudentProfile[]>(KEYS.profiles, []);
  return profiles.find((p) => p.id === id) || null;
}

// ===== 报告 =====

/** 保存报告 */
export function saveReport(report: DiagnosticReport): void {
  const reports = readStorage<DiagnosticReport[]>(KEYS.reports, []);
  const index = reports.findIndex((r) => r.id === report.id);
  if (index >= 0) {
    reports[index] = report;
  } else {
    reports.push(report);
  }

  // 超出50份时清理最旧的（非示范报告）
  if (reports.length > MAX_REPORTS) {
    const sorted = reports
      .filter((r) => !r.isSample)
      .sort((a, b) => new Date(a.generatedAt).getTime() - new Date(b.generatedAt).getTime());
    const toRemove = sorted.slice(0, reports.length - MAX_REPORTS);
    const removeIds = new Set(toRemove.map((r) => r.id));
    const filtered = reports.filter((r) => !removeIds.has(r.id));
    writeStorage(KEYS.reports, filtered);
  } else {
    writeStorage(KEYS.reports, reports);
  }
}

/** 获取报告 */
export function getReport(id: string): DiagnosticReport | null {
  const reports = readStorage<DiagnosticReport[]>(KEYS.reports, []);
  return reports.find((r) => r.id === id) || null;
}

/** 获取报告列表 */
export function getReportList(): ReportListItem[] {
  const reports = readStorage<DiagnosticReport[]>(KEYS.reports, []);
  return reports
    .map((r) => {
      // 尝试从关联的学生信息中获取姓名
      const profile = r.studentProfileId ? getStudentProfile(r.studentProfileId) : null;
      return {
        id: r.id,
        childName: r.isSample ? '示范' : (profile?.childName || ''),
        gradeLevel: profile?.gradeLevel ?? 0,
        overallScore: r.overallScore,
        overallLevel: r.overallLevel,
        generatedAt: r.generatedAt,
      };
    })
    .sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime());
}

/** 删除报告 */
export function deleteReport(id: string): void {
  const reports = readStorage<DiagnosticReport[]>(KEYS.reports, []);
  writeStorage(
    KEYS.reports,
    reports.filter((r) => r.id !== id),
  );
}

// ===== 免费报告使用 =====

/** 获取免费报告使用记录 */
export function getFreeUsage(): FreeReportUsage {
  const deviceId = getDeviceId();
  const stored = readStorage<FreeReportUsage | null>(KEYS.freeUsage, null);
  if (!stored) {
    return { deviceId, usedCount: 0, lastUsedAt: '' };
  }
  return stored;
}

/** 增加免费报告使用次数 */
export function incrementFreeUsage(): void {
  const usage = getFreeUsage();
  usage.usedCount += 1;
  usage.lastUsedAt = new Date().toISOString();
  writeStorage(KEYS.freeUsage, usage);
}

/** 是否可以生成免费报告 */
export function canGenerateFreeReport(): boolean {
  const usage = getFreeUsage();
  return usage.usedCount < 1;
}

// ===== 订阅 =====

/** 获取订阅信息 */
export function getSubscription(): Subscription | null {
  return readStorage<Subscription | null>(KEYS.subscription, null);
}

/** 保存订阅信息 */
export function saveSubscription(sub: Subscription): void {
  writeStorage(KEYS.subscription, sub);
}
