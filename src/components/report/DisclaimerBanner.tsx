import React from 'react';
import Typography from '@mui/material/Typography';
import InfoIcon from '@mui/icons-material/Info';

/** 免责声明横幅 */
export const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-warning-50 rounded-xl p-3 mx-4 my-4 flex items-start gap-2">
      <InfoIcon sx={{ color: '#F59E0B', fontSize: '20px', mt: '2px' }} />
      <Typography
        variant="caption"
        sx={{ color: '#92400E', lineHeight: 1.5, fontSize: '12px' }}
      >
        本报告由AI根据您提供的信息生成，仅供参考，不构成专业教育评估建议。
        每个孩子的发展节奏不同，建议结合实际情况灵活调整。如有严重学习困难，
        请咨询专业教育机构或心理辅导老师。
      </Typography>
    </div>
  );
};
