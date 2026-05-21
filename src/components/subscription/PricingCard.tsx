import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import { SubscribeButton } from './SubscribeButton';

interface PricingCardProps {
  title: string;
  price: string;
  period: string;
  features: string[];
  onSubscribe: () => void;
  isSubscribed: boolean;
}

/** 价格卡片 */
export const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  period,
  features,
  onSubscribe,
  isSubscribed,
}) => {
  return (
    <Card
      sx={{
        borderRadius: '20px',
        border: '2px solid #4F46E5',
        boxShadow: '0 4px 20px rgba(79, 70, 229, 0.15)',
        overflow: 'visible',
        position: 'relative',
      }}
    >
      {/* 推荐标签 */}
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-xs font-semibold px-4 py-1 rounded-full"
        style={{ backgroundColor: '#4F46E5' }}
      >
        推荐
      </div>

      <CardContent sx={{ p: 4 }}>
        <Typography variant="h6" fontWeight={600} sx={{ mb: 2, textAlign: 'center' }}>
          {title}
        </Typography>

        <div className="text-center mb-4">
          <span className="text-4xl font-bold text-gray-800">¥{price}</span>
          <span className="text-gray-400 text-sm">/{period}</span>
        </div>

        <div className="space-y-2 mb-6">
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckIcon sx={{ color: '#10B981', fontSize: '20px' }} />
              <Typography variant="body2" color="text.secondary">
                {feature}
              </Typography>
            </div>
          ))}
        </div>

        <SubscribeButton
          onSubscribe={onSubscribe}
          isSubscribed={isSubscribed}
        />
      </CardContent>
    </Card>
  );
};
