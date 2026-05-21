import React from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { PricingCard } from '../components/subscription/PricingCard';
import { useAuthStore } from '../stores/useAuthStore';

/** 订阅付费页 */
export const SubscribePage: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn, simulateSubscribe, hasSubscriptionAccess } = useAuthStore();

  const handleSubscribe = () => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    simulateSubscribe();
  };

  const isSubscribed = hasSubscriptionAccess();

  const features = [
    '无限生成诊断报告',
    '个性化每周学习计划',
    '学习进度持续追踪',
    '报告长期保存和管理',
    '优先体验新功能',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white px-6 py-10">
      <div className="text-center mb-8">
        <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
          升级为会员
        </Typography>
        <Typography variant="body2" color="text.secondary">
          解锁全部功能，助力孩子学习成长
        </Typography>
      </div>

      <PricingCard
        title="月度会员"
        price="9.9"
        period="月"
        features={features}
        onSubscribe={handleSubscribe}
        isSubscribed={isSubscribed}
      />

      {isSubscribed && (
        <div className="text-center mt-6">
          <CheckCircleIcon sx={{ color: '#10B981', fontSize: 48, mb: 1 }} />
          <Typography variant="body1" fontWeight={600} sx={{ color: '#10B981' }}>
            您已是会员
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            可无限生成诊断报告和使用追踪功能
          </Typography>
        </div>
      )}

      <div className="text-center mt-8">
        <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
          MVP阶段：点击订阅即模拟开通会员，无需真实支付
        </Typography>
      </div>
    </div>
  );
};
