import React from 'react';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

interface LoadingOverlayProps {
  message?: string;
}

/** AI 生成加载动画 */
export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  message = 'AI 正在分析学习数据，生成个性化诊断报告...',
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm">
      <div className="text-center px-8">
        <div className="relative mb-6 inline-block">
          <CircularProgress
            size={64}
            sx={{
              color: '#4F46E5',
              '& .MuiCircularProgress-circle': {
                strokeLinecap: 'round',
              },
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🧠</span>
          </div>
        </div>
        <Typography
          variant="h6"
          sx={{ color: '#1F2937', mb: 1, fontWeight: 600 }}
        >
          正在生成报告
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: '#6B7280', maxWidth: '280px', mx: 'auto', lineHeight: 1.6 }}
        >
          {message}
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: '#9CA3AF', mt: 2, display: 'block' }}
        >
          预计需要 10-15 秒
        </Typography>
      </div>
    </div>
  );
};
