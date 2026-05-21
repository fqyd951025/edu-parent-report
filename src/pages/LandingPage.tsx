import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import SchoolIcon from '@mui/icons-material/School';
import { useFreeReport } from '../hooks/useFreeReport';

/** 首页 Landing */
export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { canGenerate } = useFreeReport();

  const features = [
    {
      icon: <AssessmentIcon sx={{ fontSize: 32, color: '#4F46E5' }} />,
      title: '智能诊断',
      desc: 'AI分析各科成绩与学习习惯，精准定位薄弱环节',
    },
    {
      icon: <AutoGraphIcon sx={{ fontSize: 32, color: '#10B981' }} />,
      title: '个性计划',
      desc: '生成针对性的每周学习计划，科学分配学习时间',
    },
    {
      icon: <SchoolIcon sx={{ fontSize: 32, color: '#F59E0B' }} />,
      title: '持续追踪',
      desc: '每周更新学习进度，动态调整学习策略',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Hero 区域 */}
      <div className="px-6 pt-16 pb-10 text-center">
        <div className="inline-block mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-400 flex items-center justify-center shadow-lg">
            <span className="text-3xl">🎓</span>
          </div>
        </div>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: '#1F2937', mb: 1.5 }}
        >
          亲学报告
        </Typography>
        <Typography
          variant="h6"
          sx={{ color: '#4F46E5', fontWeight: 600, mb: 2, fontSize: '18px' }}
        >
          AI学习诊断与规划
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: '#6B7280', maxWidth: '320px', mx: 'auto', lineHeight: 1.7 }}
        >
          了解孩子的学习状况，获取个性化学习建议，
          让每一分钟的学习都更有价值
        </Typography>
      </div>

      {/* CTA 按钮 */}
      <div className="px-6 mb-10">
        <Button
          variant="contained"
          fullWidth
          onClick={() => navigate('/form')}
          sx={{
            py: 1.8,
            fontSize: '18px',
            fontWeight: 700,
            backgroundColor: '#4F46E5',
            borderRadius: '14px',
            boxShadow: '0 8px 24px rgba(79, 70, 229, 0.35)',
            '&:hover': {
              backgroundColor: '#4338CA',
              boxShadow: '0 8px 28px rgba(79, 70, 229, 0.45)',
            },
          }}
        >
          {canGenerate ? '免费开始诊断' : '开始诊断'}
        </Button>
        {!canGenerate && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              textAlign: 'center',
              mt: 1,
              color: '#9CA3AF',
            }}
          >
            免费次数已用完，订阅后可无限生成
          </Typography>
        )}
      </div>

      {/* 功能介绍 */}
      <div className="px-6 pb-10">
        <div className="space-y-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 flex items-start gap-4 shadow-sm border border-gray-50"
            >
              <div className="flex-shrink-0">{f.icon}</div>
              <div>
                <Typography variant="body1" fontWeight={600} sx={{ mb: 0.5 }}>
                  {f.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {f.desc}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 示范报告入口 */}
      <div className="px-6 pb-8">
        <Button
          variant="text"
          fullWidth
          onClick={() => navigate('/sample/0')}
          sx={{ color: '#6B7280', fontSize: '14px' }}
        >
          查看示范报告 →
        </Button>
      </div>

      {/* 底部 */}
      <div className="text-center pb-6">
        <Typography variant="caption" sx={{ color: '#D1D5DB' }}>
          亲学报告 © 2025 · 面向家长的学习诊断工具
        </Typography>
      </div>
    </div>
  );
};
