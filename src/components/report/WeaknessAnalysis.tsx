import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import type { DiagnosticReport } from '../../types';

interface WeaknessAnalysisProps {
  report: DiagnosticReport;
}

/** 薄弱点分析 */
export const WeaknessAnalysis: React.FC<WeaknessAnalysisProps> = ({ report }) => {
  return (
    <Card
      sx={{
        borderRadius: '16px',
        border: '1px solid #FEE2E2',
        boxShadow: 'none',
        mb: 2,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* 关键薄弱点 */}
        <div className="mb-3">
          <Typography variant="body1" fontWeight={700} sx={{ color: '#EF4444', mb: 1 }}>
            🔴 关键薄弱点
          </Typography>
          {report.keyWeaknesses.map((w, i) => (
            <div
              key={i}
              className="flex items-start gap-2 py-1.5"
            >
              <span className="text-red-400 text-sm mt-0.5">•</span>
              <Typography variant="body2" color="text.secondary">
                {w}
              </Typography>
            </div>
          ))}
        </div>

        {/* 核心建议 */}
        <div>
          <Typography variant="body1" fontWeight={700} sx={{ color: '#4F46E5', mb: 1 }}>
            💡 核心建议
          </Typography>
          {report.keySuggestions.map((s, i) => (
            <div
              key={i}
              className="flex items-start gap-2 py-1.5"
            >
              <span className="text-primary-400 text-sm mt-0.5">•</span>
              <Typography variant="body2" color="text.secondary">
                {s}
              </Typography>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
