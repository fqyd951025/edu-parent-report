import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import { useReportStore } from '../stores/useReportStore';
import { SAMPLE_REPORTS } from '../constants';
import { RadarChartLazy as RadarChart } from '../components/report/RadarChartLazy';
import { SubjectCard } from '../components/report/SubjectCard';
import { WeeklyPlan } from '../components/report/WeeklyPlan';
import { ReportSummary } from '../components/report/ReportSummary';
import { WeaknessAnalysis } from '../components/report/WeaknessAnalysis';
import { DisclaimerBanner } from '../components/report/DisclaimerBanner';
import { BrandWatermark } from '../components/common/BrandWatermark';
import { formatDateCN } from '../utils/formatDate';

/** 示范报告展示页 */
export const SampleReportPage: React.FC = () => {
  const { index } = useParams<{ index: string }>();
  const navigate = useNavigate();
  const { loadSampleReport, currentReport } = useReportStore();

  const sampleIndex = Math.max(0, Math.min(Number(index || 0), SAMPLE_REPORTS.length - 1));

  useEffect(() => {
    loadSampleReport(sampleIndex);
  }, [sampleIndex, loadSampleReport]);

  if (!currentReport) {
    return (
      <div className="flex items-center justify-center py-20">
        <Typography color="text.secondary">加载中...</Typography>
      </div>
    );
  }

  const report = currentReport;

  return (
    <div className="bg-gray-50 min-h-screen pb-6">
      {/* 示范报告标签 */}
      <div className="bg-warning-50 px-4 py-2 text-center">
        <Typography variant="caption" sx={{ color: '#92400E', fontWeight: 500 }}>
          📌 这是示范报告，实际报告将根据您孩子的信息个性化生成
        </Typography>
      </div>

      {/* 报告内容 */}
      <div id="report-content" className="px-4 pt-4">
        <Typography
          variant="caption"
          sx={{ color: '#9CA3AF', display: 'block', mb: 2 }}
        >
          生成于 {formatDateCN(report.generatedAt)}
        </Typography>

        <ReportSummary report={report} />

        <div className="mb-4">
          <RadarChart subjectAnalyses={report.subjectAnalyses} />
        </div>

        <WeaknessAnalysis report={report} />

        <div className="mb-4">
          <h3 className="text-base font-semibold text-gray-800 mb-3">
            📊 各科详细分析
          </h3>
          {report.subjectAnalyses.map((analysis) => (
            <SubjectCard key={analysis.subjectId} analysis={analysis} />
          ))}
        </div>

        <div className="mb-4">
          <WeeklyPlan
            dailyTasks={report.weeklyPlan.dailyTasks}
            weekLabel={report.weeklyPlan.weekLabel}
            goals={report.weeklyPlan.goals}
            totalMinutes={report.weeklyPlan.totalMinutes}
          />
        </div>
      </div>

      <DisclaimerBanner />

      {/* 切换示范报告 */}
      <div className="px-4 mb-4 flex gap-2">
        {SAMPLE_REPORTS.map((_, i) => (
          <Button
            key={i}
            variant={i === sampleIndex ? 'contained' : 'outlined'}
            size="small"
            onClick={() => navigate(`/sample/${i}`)}
            sx={{
              flex: 1,
              fontSize: '12px',
              ...(i === sampleIndex
                ? { backgroundColor: '#4F46E5' }
                : { borderColor: '#D1D5DB', color: '#6B7280' }),
            }}
          >
            示范{i + 1}
          </Button>
        ))}
      </div>

      {/* 开始诊断按钮 */}
      <div className="px-4 mb-4">
        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate('/form')}
          sx={{
            py: 1.5,
            fontSize: '16px',
            fontWeight: 700,
            backgroundColor: '#4F46E5',
            '&:hover': { backgroundColor: '#4338CA' },
          }}
        >
          为我的孩子生成报告
        </Button>
      </div>

      <BrandWatermark />
    </div>
  );
};
