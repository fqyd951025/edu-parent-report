import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import type { DiagnosticReport } from '../../types';

interface ReportSummaryProps {
  report: DiagnosticReport;
}

/** 总评组件 */
export const ReportSummary: React.FC<ReportSummaryProps> = ({ report }) => {
  const scoreColor =
    report.overallScore >= 90
      ? '#10B981'
      : report.overallScore >= 75
        ? '#3B82F6'
        : report.overallScore >= 60
          ? '#F59E0B'
          : '#EF4444';

  return (
    <Card
      sx={{
        borderRadius: '20px',
        background: 'linear-gradient(135deg, #4F46E5 0%, #818CF8 100%)',
        color: '#FFFFFF',
        mb: 2,
        overflow: 'visible',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* 得分圈 */}
        <div className="flex items-center gap-4 mb-3">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
          >
            <div className="text-center">
              <div className="text-2xl font-bold tabular-nums">{report.overallScore}</div>
              <div className="text-xs opacity-80">综合分</div>
            </div>
          </div>
          <div className="flex-1">
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{ color: '#FFFFFF', mb: 0.5 }}
            >
              {report.overallLevel}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}
            >
              {report.overallSummary}
            </Typography>
          </div>
        </div>

        {/* 进度条 */}
        <div className="mt-2">
          <div className="flex justify-between text-xs opacity-80 mb-1">
            <span>综合得分</span>
            <span className="tabular-nums">{report.overallScore}/100</span>
          </div>
          <LinearProgress
            variant="determinate"
            value={report.overallScore}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: 'rgba(255,255,255,0.2)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                backgroundColor: '#FFFFFF',
              },
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
};
