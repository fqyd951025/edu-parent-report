import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useAuthStore } from '../stores/useAuthStore';

/** 登录页 - 手机号模拟登录 */
export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendCode = () => {
    if (phone.length < 11) return;
    // MVP: 模拟发送验证码
    setCodeSent(true);
  };

  const handleLogin = async () => {
    if (!phone || !code) return;
    setLoading(true);
    try {
      await login(phone, code);
      navigate(-1);
    } catch (err) {
      // 登录失败提示
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-12">
      <div className="text-center mb-10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-400 flex items-center justify-center mx-auto mb-4 shadow-lg">
          <span className="text-2xl">🎓</span>
        </div>
        <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
          欢迎回来
        </Typography>
        <Typography variant="body2" color="text.secondary">
          登录后可保存报告和追踪学习进度
        </Typography>
      </div>

      <div className="space-y-4 max-w-sm mx-auto">
        <TextField
          label="手机号"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          fullWidth
          placeholder="请输入手机号"
          type="tel"
          variant="outlined"
        />

        <div className="flex gap-2">
          <TextField
            label="验证码"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="请输入验证码"
            type="text"
            variant="outlined"
            sx={{ flex: 1 }}
          />
          <Button
            variant="outlined"
            onClick={handleSendCode}
            disabled={phone.length < 11 || codeSent}
            sx={{
              minWidth: '110px',
              borderColor: '#4F46E5',
              color: '#4F46E5',
              '&:hover': { borderColor: '#4338CA' },
              '&:disabled': { borderColor: '#E5E7EB', color: '#9CA3AF' },
            }}
          >
            {codeSent ? '已发送' : '获取验证码'}
          </Button>
        </div>

        <Button
          variant="contained"
          fullWidth
          onClick={handleLogin}
          disabled={!phone || !code || loading}
          sx={{
            mt: 4,
            py: 1.5,
            fontSize: '16px',
            backgroundColor: phone && code ? '#4F46E5' : '#E5E7EB',
            '&:hover': { backgroundColor: phone && code ? '#4338CA' : '#E5E7EB' },
          }}
        >
          {loading ? '登录中...' : '登录'}
        </Button>

        <Typography
          variant="caption"
          sx={{ display: 'block', textAlign: 'center', color: '#9CA3AF', mt: 3 }}
        >
          MVP阶段：任何验证码均可登录
        </Typography>
      </div>
    </div>
  );
};
