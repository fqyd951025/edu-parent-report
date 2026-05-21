import React from 'react';
import Typography from '@mui/material/Typography';

/** 品牌水印 */
export const BrandWatermark: React.FC = () => {
  return (
    <div className="text-center py-4">
      <Typography
        variant="caption"
        sx={{ color: '#D1D5DB', fontSize: '11px' }}
      >
        亲学报告 · AI学习诊断与规划
      </Typography>
    </div>
  );
};
