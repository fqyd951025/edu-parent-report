import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useReportStore } from '../stores/useReportStore';
import { RadarChartLazy as RadarChart } from '../components/report/RadarChartLazy';
import { SubjectCard } from '../components/report/SubjectCard';
import { WeeklyPlan } from '../components/report/WeeklyPlan';
import { ReportSummary } from '../components/report/ReportSummary';
import { WeaknessAnalysis } from '../components/report/WeaknessAnalysis';
import { DisclaimerBanner } from '../components/report/DisclaimerBanner';
import { SharePanel } from '../components/report/SharePanel';
import { BrandWatermark } from '../components/common/BrandWatermark';
import { formatDateCN } from '../utils/formatDate';

/** 诊断报告页 */
export const ReportPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentReport, loadReport } = useReportStore();

  useEffect(() => {
    if (id) {
      loadReport(id);
    }
  }, [id, loadReport]);

  if (!currentReport) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6">
        <span className="text-5xl mb-4">😕</span>
        <Typography variant="h6" sx={{ mb: 1, color: '#374151' }}>
          报告未找到
        </Typography>
        <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 3 }}>
          该报告可能已被删除或不存在
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/')}
          sx={{ backgroundColor: '#4F46E5' }}
        >
          返回首页
        </Button>
      </div>
    );
  }

  const report = currentReport;

  return (
    <div className="bg-gray-50 min-h-screen pb-6">
      {/* 报告内容区 - 用于截图分享 */}
      <div id="report-content" className="px-4 pt-4">
        {/* 日期 */}
        <Typography
          variant="caption"
          sx={{ color: '#9CA3AF', display: 'block', mb: 2 }}
        >
          生成于 {formatDateCN(report.generatedAt)}
        </Typography>

        {/* 总评 */}
        <ReportSummary report={report} />

        {/* 雷达图 */}
        <div className="mb-4">
          <RadarChart subjectAnalyses={report.subjectAnalyses} />
        </div>

        {/* 薄弱点分析 */}
        <WeaknessAnalysis report={report} />

        {/* 各科分析 */}
        <div className="mb-4">
          <h3 className="text-base font-semibold text-gray-800 mb-3">
            📊 各科详细分析
          </h3>
          {report.subjectAnalyses.map((analysis) => (
            <SubjectCard key={analysis.subjectId} analysis={analysis} />
          ))}
        </div>

        {/* 每周学习计划 */}
        <div className="mb-4">
          <WeeklyPlan
            dailyTasks={report.weeklyPlan.dailyTasks}
            weekLabel={report.weeklyPlan.weekLabel}
            goals={report.weeklyPlan.goals}
            totalMinutes={report.weeklyPlan.totalMinutes}
          />
        </div>
      </div>

      {/* 免责声明 - 不包含在截图内 */}
      <DisclaimerBanner />

      {/* 分享按钮 */}
      <div className="px-4 mb-4">
        <SharePanel report={report} />
      </div>

      {/* 追踪入口 */}
      <div className="px-4 mb-4">
        <Button
          variant="outlined"
          fullWidth
          onClick={() => navigate(`/tracking/${report.id}`)}
          sx={{
            borderColor: '#10B981',
            color: '#10B981',
            '&:hover': { borderColor: '#059669', backgroundColor: '#ECFDF5' },
          }}
        >
          📈 开始每周追踪
        </Button>
      </div>

      {/* 品牌水印 */}
      <BrandWatermark />
    </div>
  );
};
