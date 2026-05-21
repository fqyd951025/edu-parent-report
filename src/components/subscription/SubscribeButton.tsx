import React from 'react';
import Button from '@mui/material/Button';

interface SubscribeButtonProps {
  onSubscribe: () => void;
  isSubscribed: boolean;
}

/** 订阅按钮 */
export const SubscribeButton: React.FC<SubscribeButtonProps> = ({
  onSubscribe,
  isSubscribed,
}) => {
  if (isSubscribed) {
    return (
      <Button
        variant="outlined"
        fullWidth
        disabled
        sx={{
          py: 1.5,
          borderColor: '#10B981',
          color: '#10B981',
          fontSize: '16px',
        }}
      >
        已订阅
      </Button>
    );
  }

  return (
    <Button
      variant="contained"
      fullWidth
      onClick={onSubscribe}
      sx={{
        py: 1.5,
        fontSize: '16px',
        fontWeight: 700,
        backgroundColor: '#4F46E5',
        '&:hover': { backgroundColor: '#4338CA' },
      }}
    >
      立即订阅
    </Button>
  );
};
