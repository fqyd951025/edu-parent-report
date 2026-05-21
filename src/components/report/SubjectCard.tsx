import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import type { SubjectAnalysis } from '../../types';
import { getSubjectConfig } from '../../constants';

interface SubjectCardProps {
  analysis: SubjectAnalysis;
}

/** 单科分析卡片 */
export const SubjectCard: React.FC<SubjectCardProps> = ({ analysis }) => {
  const config = getSubjectConfig(analysis.subjectId);

  const levelColor = analysis.score >= 4 ? '#10B981' : analysis.score >= 3 ? '#F59E0B' : '#EF4444';
  const levelBgColor = analysis.score >= 4 ? '#D1FAE5' : analysis.score >= 3 ? '#FEF3C7' : '#FEE2E2';

  return (
    <Card
      sx={{
        borderRadius: '16px',
        border: '1px solid #F3F4F6',
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        mb: 2,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* 头部 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{config.icon}</span>
            <Typography variant="h6" fontWeight={700} sx={{ fontSize: '18px' }}>
              {config.name}
            </Typography>
          </div>
          <Chip
            label={analysis.level}
            size="small"
            sx={{
              backgroundColor: levelBgColor,
              color: levelColor,
              fontWeight: 600,
              fontSize: '13px',
            }}
          />
        </div>

        {/* 总评 */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2, lineHeight: 1.6 }}
        >
          {analysis.summary}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        {/* 优势 */}
        <div className="mb-2">
          <Typography variant="body2" fontWeight={600} sx={{ color: '#10B981', mb: 0.5 }}>
            ✅ 优势
          </Typography>
          {analysis.strengths.map((s, i) => (
            <Typography key={i} variant="body2" color="text.secondary" sx={{ pl: 1.5, mb: 0.3 }}>
              · {s}
            </Typography>
          ))}
        </div>

        {/* 薄弱点 */}
        <div className="mb-2">
          <Typography variant="body2" fontWeight={600} sx={{ color: '#EF4444', mb: 0.5 }}>
            ⚠️ 待提升
          </Typography>
          {analysis.weaknesses.map((w, i) => (
            <Typography key={i} variant="body2" color="text.secondary" sx={{ pl: 1.5, mb: 0.3 }}>
              · {w}
            </Typography>
          ))}
        </div>

        {/* 建议 */}
        <div>
          <Typography variant="body2" fontWeight={600} sx={{ color: '#4F46E5', mb: 0.5 }}>
            💡 建议
          </Typography>
          {analysis.suggestions.map((s, i) => (
            <Typography key={i} variant="body2" color="text.secondary" sx={{ pl: 1.5, mb: 0.3 }}>
              · {s}
            </Typography>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
