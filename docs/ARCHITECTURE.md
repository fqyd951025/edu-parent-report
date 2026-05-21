# 亲学报告 - 系统架构设计文档

> 产品：亲学报告 — 面向小学生和初中生家长的 AI 学习诊断与规划工具  
> 架构师：高见远（Gao）  
> 日期：2025-07-11

---

## 1. 实现方案 + 框架选型

### 1.1 整体架构

采用 **纯前端 SPA 架构**，MVP 阶段不设独立后端服务器：

```
┌─────────────────────────────────────────────┐
│              用户浏览器 (SPA)                 │
│  ┌─────────┐ ┌──────────┐ ┌──────────────┐  │
│  │ React UI │ │ State Mgr│ │ Router       │  │
│  └────┬─────┘ └────┬─────┘ └──────┬───────┘  │
│       │            │              │           │
│  ┌────▼────────────▼──────────────▼───────┐  │
│  │           Service Layer                │  │
│  │  ┌──────────┐ ┌────────┐ ┌─────────┐  │  │
│  │  │ AI Svc   │ │ Auth   │ │ Storage │  │  │
│  │  │(LLM API) │ │ Svc    │ │ Svc     │  │  │
│  │  └──────────┘ └────────┘ └─────────┘  │  │
│  └────────────┬───────────────────────────┘  │
│               │                              │
└───────────────┼──────────────────────────────┘
                │
        ┌───────▼────────┐
        │  External APIs │
        │  ┌───────────┐ │
        │  │ LLM API   │ │
        │  │(DeepSeek/ │ │
        │  │ OpenAI)   │ │
        │  └───────────┘ │
        └────────────────┘
```

### 1.2 关键技术决策

| 决策项 | 选择 | 理由 |
|--------|------|------|
| 构建工具 | Vite 5 | 极速 HMR，开箱即用的 React 模板 |
| UI 框架 | React 18 | 生态最成熟，MUI/Tailwind 生态完善 |
| 组件库 | MUI 5 | 企业级组件库，主题定制强 |
| 样式方案 | Tailwind CSS 3 + MUI sx | Tailwind 用于布局/间距，MUI sx 用于组件级样式 |
| 状态管理 | Zustand | 极简 API，无 boilerplate，适合小团队 |
| 路由 | React Router 6 | React 标准路由方案 |
| 图表 | ECharts (via echarts-for-react) | 雷达图/进度条/柱状图功能强大，中文生态好 |
| 截图分享 | html2canvas | 前端截图生成长图，无需后端 |
| 二维码 | qrcode.react | 纯前端二维码生成 |
| AI 调用 | fetch 直接调用 LLM API | MVP 阶段无需后端代理，环境变量存 API Key |
| 数据持久化 | localStorage | MVP 阶段无需数据库，后续可迁移 |
| 登录方案 | MVP：手机号+验证码（模拟） | 微信扫码登录需企业资质，MVP 先用简单方案 |
| 支付方案 | MVP：模拟订阅状态 | 后续接入微信支付 |
| 部署 | Vercel | 免费、自动 CI/CD、边缘函数支持 |

### 1.3 架构模式

采用 **分层架构 + 服务模式**：

- **View 层**：React 组件（MUI + Tailwind），纯展示+交互
- **Store 层**：Zustand stores，管理全局状态
- **Service 层**：封装 AI API 调用、localStorage 操作、认证逻辑
- **Utils 层**：工具函数、常量、类型定义

### 1.4 部署方案

- **Vercel** 部署，自动从 Git 仓库构建
- 环境变量通过 Vercel Dashboard 配置（API Key 等）
- 域名可使用 Vercel 子域名或自定义域名
- 后续如需后端，可使用 Vercel Serverless Functions

---

## 2. 文件列表及相对路径

```
edu-parent-report/
├── index.html                              # HTML 入口
├── package.json                            # 依赖声明
├── vite.config.ts                          # Vite 配置
├── tsconfig.json                           # TypeScript 配置
├── tailwind.config.ts                      # Tailwind 配置
├── postcss.config.js                       # PostCSS 配置
├── .env.example                            # 环境变量示例
├── .gitignore
├── public/
│   ├── favicon.ico
│   └── logo.svg                            # 品牌 Logo
├── src/
│   ├── main.tsx                            # React 入口
│   ├── App.tsx                             # 根组件 + 路由
│   ├── vite-env.d.ts
│   ├── types/
│   │   ├── index.ts                        # 全局类型导出
│   │   ├── student.ts                      # 学生/表单相关类型
│   │   ├── report.ts                       # 报告相关类型
│   │   └── subscription.ts                 # 订阅/用户相关类型
│   ├── constants/
│   │   ├── index.ts                        # 常量导出
│   │   ├── subjects.ts                     # 科目配置（名称、图标、颜色）
│   │   ├── questions.ts                    # 学习习惯问卷题目
│   │   ├── gradeLevels.ts                  # 年级段配置
│   │   └── sampleReports.ts                # 3份预生成示范报告数据
│   ├── stores/
│   │   ├── useStudentStore.ts              # 学生信息 store
│   │   ├── useReportStore.ts               # 报告数据 store
│   │   └── useAuthStore.ts                 # 认证/订阅 store
│   ├── services/
│   │   ├── aiService.ts                    # LLM API 调用封装
│   │   ├── storageService.ts               # localStorage CRUD
│   │   ├── authService.ts                  # 认证服务（MVP 模拟）
│   │   ├── shareService.ts                 # 截图+分享服务
│   │   └── promptTemplates.ts              # AI Prompt 模板
│   ├── hooks/
│   │   ├── useAIReport.ts                  # AI 报告生成 hook
│   │   └── useFreeReport.ts                # 免费报告次数控制 hook
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx               # 全局布局壳（Header+底部导航）
│   │   │   ├── Header.tsx                  # 顶部导航栏
│   │   │   └── BottomNav.tsx               # 底部导航栏
│   │   ├── form/
│   │   │   ├── StepBasicInfo.tsx           # 第1步：基本信息
│   │   │   ├── StepSubjectScore.tsx        # 第2步：各科成绩自评
│   │   │   ├── StepLearningHabit.tsx       # 第3步：学习习惯问卷
│   │   │   └── FormStepper.tsx             # 步骤条容器
│   │   ├── report/
│   │   │   ├── RadarChart.tsx              # 雷达图组件
│   │   │   ├── SubjectCard.tsx             # 单科分析卡片
│   │   │   ├── WeeklyPlan.tsx              # 每周学习计划
│   │   │   ├── DailyTask.tsx               # 单日任务卡片
│   │   │   ├── ReportSummary.tsx           # 总评组件
│   │   │   ├── WeaknessAnalysis.tsx        # 薄弱点分析
│   │   │   ├── DisclaimerBanner.tsx        # 免责声明横幅
│   │   │   └── SharePanel.tsx              # 分享面板（截图+二维码）
│   │   ├── common/
│   │   │   ├── LoadingOverlay.tsx          # AI 生成加载动画
│   │   │   ├── EmptyState.tsx              # 空状态占位
│   │   │   └── BrandWatermark.tsx          # 品牌水印
│   │   └── subscription/
│   │       ├── PricingCard.tsx             # 价格卡片
│   │       └── SubscribeButton.tsx         # 订阅按钮
│   ├── pages/
│   │   ├── LandingPage.tsx                 # 首页 Landing
│   │   ├── FormPage.tsx                    # 信息采集页
│   │   ├── ReportPage.tsx                  # 诊断报告页
│   │   ├── SubscribePage.tsx               # 订阅付费页
│   │   ├── ReportListPage.tsx              # 我的报告列表
│   │   ├── TrackingPage.tsx                # 每周追踪更新页
│   │   ├── LoginPage.tsx                   # 登录页
│   │   ├── PrivacyPage.tsx                 # 隐私政策页
│   │   └── SampleReportPage.tsx            # 示范报告展示页
│   ├── utils/
│   │   ├── formatDate.ts                   # 日期格式化
│   │   └── reportUtils.ts                  # 报告数据处理工具
│   └── theme/
│       └── theme.ts                        # MUI 主题定制
└── docs/
    ├── ARCHITECTURE.md                     # 本文档
    ├── sequence-diagram.mermaid            # 时序图
    └── class-diagram.mermaid               # 类图
```

---

## 3. 数据结构和接口

### 3.1 核心数据模型

```typescript
// ===== student.ts =====

/** 年级段 */
type GradePhase = 'primary-low' | 'primary-mid' | 'primary-high' | 'junior';
// primary-low: 1-2年级, primary-mid: 3-4年级, primary-high: 5-6年级, junior: 7-9年级

/** 年级 */
type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

/** 成绩自评等级 */
type ScoreLevel = 1 | 2 | 3 | 4 | 5;
// 1=很差 2=较差 3=一般 4=较好 5=很好

/** 科目枚举 */
type SubjectId = 'chinese' | 'math' | 'english' | 'science' | 'social';

/** 各科成绩自评 */
interface SubjectScore {
  subjectId: SubjectId;
  score: ScoreLevel;
}

/** 问卷答案 */
interface QuestionAnswer {
  questionId: string;
  answer: number; // 1-5 分
}

/** 学生信息表单（完整输入） */
interface StudentProfile {
  id: string;                    // UUID
  childName: string;             // 孩子姓名（昵称）
  gradeLevel: GradeLevel;        // 年级
  gradePhase: GradePhase;        // 年级段（自动计算）
  subjectScores: SubjectScore[]; // 各科成绩自评
  questionAnswers: QuestionAnswer[]; // 学习习惯问卷
  createdAt: string;             // ISO 8601
}

// ===== report.ts =====

/** 科目分析 */
interface SubjectAnalysis {
  subjectId: SubjectId;
  score: ScoreLevel;
  level: string;           // 如 "优秀"/"良好"/"一般"/"需加强"
  summary: string;         // 一句话总评
  strengths: string[];     // 优势点
  weaknesses: string[];    // 薄弱点
  suggestions: string[];   // 针对性建议
}

/** 每日任务 */
interface DailyTask {
  day: string;             // 如 "周一"
  subjectId: SubjectId;
  taskName: string;        // 任务名称
  duration: number;        // 时长（分钟）
  description: string;     // 任务说明
  priority: 'high' | 'medium' | 'low';
}

/** 每周学习计划 */
interface WeeklyPlan {
  weekLabel: string;       // 如 "第1周"
  dailyTasks: DailyTask[];
  totalMinutes: number;    // 本周总学习时长
  goals: string[];         // 本周目标
}

/** 诊断报告 */
interface DiagnosticReport {
  id: string;                      // UUID
  studentProfileId: string;        // 关联学生信息
  generatedAt: string;             // ISO 8601
  overallScore: number;            // 综合得分 0-100
  overallLevel: string;            // 综合等级
  overallSummary: string;          // 总评文字
  subjectAnalyses: SubjectAnalysis[]; // 各科分析
  keyWeaknesses: string[];         // 关键薄弱点
  keySuggestions: string[];        // 核心建议
  weeklyPlan: WeeklyPlan;          // 每周学习计划
  isSample: boolean;               // 是否为示范报告
  sharedCount: number;             // 分享次数
}

// ===== subscription.ts =====

/** 用户 */
interface User {
  id: string;
  phone: string;
  nickname: string;
  createdAt: string;
}

/** 订阅状态 */
interface Subscription {
  userId: string;
  status: 'free' | 'active' | 'expired';
  expiresAt: string | null;
  plan: 'none' | 'monthly';
}

/** 免费报告使用记录 */
interface FreeReportUsage {
  deviceId: string;
  usedCount: number;
  lastUsedAt: string;
}

/** 历史报告条目（列表用） */
interface ReportListItem {
  id: string;
  childName: string;
  gradeLevel: GradeLevel;
  overallScore: number;
  overallLevel: string;
  generatedAt: string;
}
```

### 3.2 Service 层接口

```typescript
// ===== aiService.ts =====

interface AIService {
  /** 生成诊断报告 */
  generateReport(profile: StudentProfile): Promise<DiagnosticReport>;
  /** 生成每周学习计划 */
  generateWeeklyPlan(report: DiagnosticReport, weekNumber: number): Promise<WeeklyPlan>;
}

// ===== storageService.ts =====

interface StorageService {
  // 学生信息
  saveStudentProfile(profile: StudentProfile): void;
  getStudentProfile(id: string): StudentProfile | null;
  
  // 报告
  saveReport(report: DiagnosticReport): void;
  getReport(id: string): DiagnosticReport | null;
  getReportList(): ReportListItem[];
  deleteReport(id: string): void;
  
  // 免费报告使用
  getFreeUsage(): FreeReportUsage;
  incrementFreeUsage(): void;
  canGenerateFreeReport(): boolean;
  
  // 订阅
  getSubscription(): Subscription | null;
  saveSubscription(sub: Subscription): void;
}

// ===== shareService.ts =====

interface ShareService {
  /** 截图生成长图 */
  captureReport(elementId: string): Promise<Blob>;
  /** 生成分享图片（含水印+二维码） */
  generateShareImage(reportElementId: string, qrUrl: string): Promise<Blob>;
  /** 下载图片 */
  downloadImage(blob: Blob, filename: string): void;
}

// ===== authService.ts =====

interface AuthService {
  /** 手机号登录（MVP 模拟） */
  loginWithPhone(phone: string, code: string): Promise<User>;
  /** 获取当前用户 */
  getCurrentUser(): User | null;
  /** 登出 */
  logout(): void;
  /** 是否已登录 */
  isLoggedIn(): boolean;
}
```

### 3.3 环境变量

```bash
VITE_LLM_API_URL=https://api.deepseek.com/v1/chat/completions
VITE_LLM_API_KEY=your-api-key-here
VITE_LLM_MODEL=deepseek-chat
VITE_APP_URL=https://your-domain.vercel.app
```

---

## 4. 程序调用流程

### 4.1 核心流程：信息采集 → 报告生成 → 分享

```mermaid
sequenceDiagram
    actor User as 家长
    participant App as React App
    participant Form as 信息采集页
    participant Store as Zustand Store
    participant AI as AI Service
    participant LLM as LLM API
    participant Share as Share Service
    participant Storage as Storage Service

    User->>App: 访问首页，点击"开始诊断"
    App->>Form: 跳转到信息采集页

    %% 第1步：基本信息
    User->>Form: 填写孩子姓名、年级
    Form->>Store: 保存基本信息到 store
    Form->>Form: 自动计算 gradePhase

    %% 第2步：各科成绩
    User->>Form: 评分各科成绩(1-5)
    Form->>Store: 保存 subjectScores

    %% 第3步：学习习惯
    User->>Form: 完成学习习惯问卷(8-12题)
    Form->>Store: 保存 questionAnswers

    %% 报告生成
    User->>Form: 点击"生成报告"
    Form->>Store: 组装完整 StudentProfile
    Store->>Storage: 检查免费报告次数
    Storage-->>Store: 返回是否可用
    
    alt 免费次数已用完
        Store-->>Form: 提示需订阅
        Form->>User: 显示订阅引导
    else 免费次数可用
        Form->>AI: 调用 generateReport(profile)
        AI->>AI: 组装 Prompt（含年级段策略）
        AI->>LLM: POST /chat/completions
        User->>App: 看到加载动画
        LLM-->>AI: 返回结构化 JSON
        AI->>AI: 解析+校验 JSON
        AI-->>Form: 返回 DiagnosticReport
        
        Form->>Storage: saveReport(report)
        Form->>Storage: incrementFreeUsage()
        Form->>App: 跳转到报告页
        App->>User: 展示诊断报告
    end

    %% 分享流程
    User->>App: 点击"分享报告"
    App->>Share: captureReport("report-content")
    Share->>Share: html2canvas 截图
    Share->>Share: 添加品牌水印+二维码
    Share-->>App: 返回图片 Blob
    App->>User: 预览+下载分享图片
```

### 4.2 订阅检查流程

```mermaid
sequenceDiagram
    actor User as 家长
    participant App as React App
    participant Auth as Auth Store
    participant Storage as Storage Service

    User->>App: 尝试生成报告/查看历史
    App->>Auth: 检查登录状态
    Auth-->>App: 返回用户信息

    alt 未登录 & 免费次数未用完
        App->>Storage: canGenerateFreeReport()
        Storage-->>App: true
        App->>User: 允许生成
    else 未登录 & 免费次数已用完
        App->>User: 引导登录+订阅
    else 已登录 & 订阅有效
        App->>User: 允许所有操作
    else 已登录 & 订阅过期
        App->>User: 引导续费
    end
```

---

## 5. 任务列表

### T01: 项目基础设施

**描述**：搭建项目脚手架，配置所有构建工具和基础文件，确保项目可运行。

**涉及文件**：
- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `tailwind.config.ts`
- `postcss.config.js`
- `.env.example`
- `.gitignore`
- `index.html`
- `public/favicon.ico`
- `public/logo.svg`
- `src/main.tsx`
- `src/App.tsx`
- `src/vite-env.d.ts`
- `src/theme/theme.ts`

**依赖**：无

**优先级**：P0

---

### T02: 数据层 + 服务层

**描述**：定义所有 TypeScript 类型、常量配置、Zustand Store 和 Service 层实现，为 UI 层提供完整的数据和服务支撑。

**涉及文件**：
- `src/types/index.ts`
- `src/types/student.ts`
- `src/types/report.ts`
- `src/types/subscription.ts`
- `src/constants/index.ts`
- `src/constants/subjects.ts`
- `src/constants/questions.ts`
- `src/constants/gradeLevels.ts`
- `src/constants/sampleReports.ts`
- `src/stores/useStudentStore.ts`
- `src/stores/useReportStore.ts`
- `src/stores/useAuthStore.ts`
- `src/services/aiService.ts`
- `src/services/storageService.ts`
- `src/services/authService.ts`
- `src/services/shareService.ts`
- `src/services/promptTemplates.ts`
- `src/hooks/useAIReport.ts`
- `src/hooks/useFreeReport.ts`
- `src/utils/formatDate.ts`
- `src/utils/reportUtils.ts`

**依赖**：T01

**优先级**：P0

---

### T03: 核心页面组件（首页 + 信息采集 + 诊断报告）

**描述**：实现产品核心流程的三个关键页面及其子组件，包括首页引导、3步表单采集、AI 报告生成与展示（含雷达图、科目卡片、学习计划）。

**涉及文件**：
- `src/pages/LandingPage.tsx`
- `src/pages/FormPage.tsx`
- `src/pages/ReportPage.tsx`
- `src/components/layout/AppLayout.tsx`
- `src/components/layout/Header.tsx`
- `src/components/layout/BottomNav.tsx`
- `src/components/form/StepBasicInfo.tsx`
- `src/components/form/StepSubjectScore.tsx`
- `src/components/form/StepLearningHabit.tsx`
- `src/components/form/FormStepper.tsx`
- `src/components/report/RadarChart.tsx`
- `src/components/report/SubjectCard.tsx`
- `src/components/report/WeeklyPlan.tsx`
- `src/components/report/DailyTask.tsx`
- `src/components/report/ReportSummary.tsx`
- `src/components/report/WeaknessAnalysis.tsx`
- `src/components/report/DisclaimerBanner.tsx`
- `src/components/report/SharePanel.tsx`
- `src/components/common/LoadingOverlay.tsx`
- `src/components/common/EmptyState.tsx`
- `src/components/common/BrandWatermark.tsx`

**依赖**：T02

**优先级**：P0

---

### T04: 辅助页面组件（登录 + 订阅 + 报告列表 + 追踪 + 隐私 + 示范报告）

**描述**：实现所有辅助页面，包括登录、订阅付费、历史报告列表、每周追踪、隐私政策、示范报告展示，以及相关子组件。

**涉及文件**：
- `src/pages/LoginPage.tsx`
- `src/pages/SubscribePage.tsx`
- `src/pages/ReportListPage.tsx`
- `src/pages/TrackingPage.tsx`
- `src/pages/PrivacyPage.tsx`
- `src/pages/SampleReportPage.tsx`
- `src/components/subscription/PricingCard.tsx`
- `src/components/subscription/SubscribeButton.tsx`

**依赖**：T03

**优先级**：P1

---

### T05: 路由集成 + 最终联调

**描述**：配置完整路由、集成所有页面组件、处理页面间跳转逻辑、添加全局错误处理、移动端适配调优、最终端到端联调。

**涉及文件**：
- `src/App.tsx`（更新路由配置）
- `src/main.tsx`（确认入口配置）
- `src/theme/theme.ts`（最终主题调优）
- 所有页面组件（微调适配）

**依赖**：T04

**优先级**：P0

---

### 任务依赖图

```mermaid
graph LR
    T01[T01: 项目基础设施] --> T02[T02: 数据层+服务层]
    T02 --> T03[T03: 核心页面组件]
    T03 --> T04[T04: 辅助页面组件]
    T04 --> T05[T05: 路由集成+联调]
```

---

## 6. 依赖包列表

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.23.1",
    "@mui/material": "^5.15.20",
    "@mui/icons-material": "^5.15.20",
    "@emotion/react": "^11.11.4",
    "@emotion/styled": "^11.11.5",
    "zustand": "^4.5.2",
    "echarts": "^5.5.0",
    "echarts-for-react": "^3.0.2",
    "html2canvas": "^1.4.1",
    "qrcode.react": "^3.1.0",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@types/uuid": "^9.0.8",
    "typescript": "^5.4.5",
    "vite": "^5.3.1",
    "@vitejs/plugin-react": "^4.3.1",
    "tailwindcss": "^3.4.4",
    "postcss": "^8.4.38",
    "autoprefixer": "^10.4.19"
  }
}
```

---

## 7. 共享知识

### 命名规范
- 组件文件：PascalCase（如 `RadarChart.tsx`）
- 工具/服务文件：camelCase（如 `aiService.ts`）
- Store 文件：`use` 前缀 + PascalCase（如 `useReportStore.ts`）
- 类型文件：camelCase（如 `student.ts`）
- 常量文件：camelCase（如 `subjects.ts`）
- CSS 类名：Tailwind 优先，仅组件级特殊样式使用 MUI `sx` prop

### 样式约定
- 移动端优先：所有页面默认按 375px 宽度设计
- Tailwind 处理：布局（flex/grid）、间距（p/m）、响应式断点
- MUI sx 处理：组件内部样式、主题色、hover/focus 状态
- 主题色：主色 `#4F46E5`（靛蓝），辅助色 `#10B981`（翠绿），警告色 `#F59E0B`
- 字体：系统默认字体栈，数字使用 tabular-nums

### AI 调用约定
- 所有 LLM 请求通过 `aiService.ts` 统一发出
- Prompt 模板集中在 `promptTemplates.ts`，使用函数式模板（传入参数返回字符串）
- LLM 返回格式要求为 JSON，在 Prompt 中明确指定 JSON Schema
- AI 生成期间显示 `LoadingOverlay` 组件，带预估时间提示
- AI 调用失败时：重试 1 次，仍失败则显示友好错误提示
- 不同年级段使用不同 Prompt 策略（通过 `gradePhase` 参数切换）

### 数据存储约定
- 所有 localStorage key 以 `qr_` 前缀开头（亲学报告缩写）
- Key 命名：`qr_profiles`, `qr_reports`, `qr_free_usage`, `qr_subscription`, `qr_user`
- 存储格式：JSON 字符串
- 报告列表不超过 50 份，超出后自动清理最旧的

### 组件约定
- 每个页面组件对应一个 `src/pages/` 下的文件
- 可复用子组件放在 `src/components/` 对应子目录
- 组件 Props 使用 TypeScript interface 定义，导出 `{ComponentName}Props` 类型
- 事件处理函数以 `handle` 前缀命名

### 路由约定
- 首页：`/`
- 信息采集：`/form`
- 诊断报告：`/report/:id`
- 示范报告：`/sample/:index`
- 订阅：`/subscribe`
- 登录：`/login`
- 报告列表：`/reports`
- 每周追踪：`/tracking/:reportId`
- 隐私政策：`/privacy`

---

## 8. 待明确事项

| # | 问题 | 影响 | 建议默认值 |
|---|------|------|-----------|
| 1 | LLM 提供商选择（DeepSeek vs OpenAI vs 其他） | Prompt 模板格式、API 调用方式、成本 | DeepSeek（性价比高，中文能力强） |
| 2 | 微信扫码登录的企业资质是否已具备 | MVP 登录方案选择 | MVP 用手机号模拟，后续接入微信 |
| 3 | 示范报告是硬编码还是预生成 JSON | 开发工作量 | 硬编码 3 份 JSON 数据到 `sampleReports.ts` |
| 4 | 分享长图的二维码指向什么 URL | 分享功能实现 | 指向产品首页 `VITE_APP_URL` |
| 5 | "每周进度追踪"的具体交互形式 | TrackingPage 设计 | 简化为手动勾选任务完成状态 |
| 6 | 是否需要 PWA 支持（离线使用） | 架构复杂度 | MVP 不做，后续考虑 |
| 7 | AI 生成报告的超时时间设置 | 用户体验 | 30 秒超时，10 秒后显示进度提示 |
| 8 | 小学低年级（1-2年级）科目是否只显示语文/数学 | 表单设计 | 是，低年级仅显示语文、数学 |
| 9 | 支付模拟的具体范围 | SubscribePage 设计 | 前端模拟订阅状态切换，不接真实支付 |
| 10 | 数据迁移策略（localStorage → 后端） | 架构预留 | Service 层抽象，后续替换实现即可 |

---

## 附录：类图

```mermaid
classDiagram
    class StudentProfile {
        +string id
        +string childName
        +GradeLevel gradeLevel
        +GradePhase gradePhase
        +SubjectScore[] subjectScores
        +QuestionAnswer[] questionAnswers
        +string createdAt
    }

    class SubjectScore {
        +SubjectId subjectId
        +ScoreLevel score
    }

    class QuestionAnswer {
        +string questionId
        +number answer
    }

    class DiagnosticReport {
        +string id
        +string studentProfileId
        +string generatedAt
        +number overallScore
        +string overallLevel
        +string overallSummary
        +SubjectAnalysis[] subjectAnalyses
        +string[] keyWeaknesses
        +string[] keySuggestions
        +WeeklyPlan weeklyPlan
        +boolean isSample
        +number sharedCount
    }

    class SubjectAnalysis {
        +SubjectId subjectId
        +ScoreLevel score
        +string level
        +string summary
        +string[] strengths
        +string[] weaknesses
        +string[] suggestions
    }

    class WeeklyPlan {
        +string weekLabel
        +DailyTask[] dailyTasks
        +number totalMinutes
        +string[] goals
    }

    class DailyTask {
        +string day
        +SubjectId subjectId
        +string taskName
        +number duration
        +string description
        +string priority
    }

    class User {
        +string id
        +string phone
        +string nickname
        +string createdAt
    }

    class Subscription {
        +string userId
        +string status
        +string expiresAt
        +string plan
    }

    class FreeReportUsage {
        +string deviceId
        +number usedCount
        +string lastUsedAt
    }

    class AIService {
        +generateReport(profile: StudentProfile) Promise~DiagnosticReport~
        +generateWeeklyPlan(report: DiagnosticReport, weekNumber: number) Promise~WeeklyPlan~
    }

    class StorageService {
        +saveStudentProfile(profile: StudentProfile) void
        +getStudentProfile(id: string) StudentProfile
        +saveReport(report: DiagnosticReport) void
        +getReport(id: string) DiagnosticReport
        +getReportList() ReportListItem[]
        +deleteReport(id: string) void
        +getFreeUsage() FreeReportUsage
        +incrementFreeUsage() void
        +canGenerateFreeReport() boolean
        +getSubscription() Subscription
        +saveSubscription(sub: Subscription) void
    }

    class ShareService {
        +captureReport(elementId: string) Promise~Blob~
        +generateShareImage(elementId: string, qrUrl: string) Promise~Blob~
        +downloadImage(blob: Blob, filename: string) void
    }

    class AuthService {
        +loginWithPhone(phone: string, code: string) Promise~User~
        +getCurrentUser() User
        +logout() void
        +isLoggedIn() boolean
    }

    StudentProfile "1" *-- "many" SubjectScore : contains
    StudentProfile "1" *-- "many" QuestionAnswer : contains
    DiagnosticReport "1" *-- "many" SubjectAnalysis : contains
    DiagnosticReport "1" *-- "1" WeeklyPlan : contains
    WeeklyPlan "1" *-- "many" DailyTask : contains
    DiagnosticReport "1" --> "1" StudentProfile : references
    User "1" --> "1" Subscription : has
    AIService ..> DiagnosticReport : generates
    StorageService ..> StudentProfile : persists
    StorageService ..> DiagnosticReport : persists
    StorageService ..> FreeReportUsage : tracks
    ShareService ..> DiagnosticReport : captures
    AuthService ..> User : authenticates
```
