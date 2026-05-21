import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormStepper } from '../components/form/FormStepper';
import { StepBasicInfo } from '../components/form/StepBasicInfo';
import { StepSubjectScore } from '../components/form/StepSubjectScore';
import { StepLearningHabit } from '../components/form/StepLearningHabit';
import { LoadingOverlay } from '../components/common/LoadingOverlay';
import { useStudentStore } from '../stores/useStudentStore';
import { useAIReport } from '../hooks/useAIReport';
import { useAuthStore } from '../stores/useAuthStore';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

/** 信息采集页 - 3步表单 */
export const FormPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const { buildProfile, gradeLevel } = useStudentStore();
  const { generate, isGenerating, error, clearError } = useAIReport();
  const authStore = useAuthStore();
  const [showPaywall, setShowPaywall] = useState(false);

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    // 检查是否可以生成报告
    if (!authStore.canGenerateReport()) {
      setShowPaywall(true);
      return;
    }

    const profile = buildProfile();
    const report = await generate(profile);

    if (report) {
      navigate(`/report/${report.id}`);
    }
  };

  const handlePaywallLogin = () => {
    setShowPaywall(false);
    navigate('/login');
  };

  const handlePaywallSubscribe = () => {
    setShowPaywall(false);
    navigate('/subscribe');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 加载动画 */}
      {isGenerating && <LoadingOverlay />}

      {/* 顶部进度条 */}
      <div className="sticky top-0 bg-white z-10 pt-4 px-4 pb-2">
        <FormStepper activeStep={activeStep} />
      </div>

      {/* 步骤内容 */}
      <div className="pb-8">
        {activeStep === 0 && <StepBasicInfo onNext={handleNext} />}
        {activeStep === 1 && (
          <StepSubjectScore onNext={handleNext} onBack={handleBack} />
        )}
        {activeStep === 2 && (
          <StepLearningHabit onSubmit={handleSubmit} onBack={handleBack} />
        )}
      </div>

      {/* 错误提示 */}
      {error && (
        <Dialog open={true} onClose={clearError}>
          <DialogTitle>生成失败</DialogTitle>
          <DialogContent>
            <Typography variant="body2">{error}</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={clearError}>关闭</Button>
            <Button variant="contained" onClick={handleSubmit}>
              重试
            </Button>
          </DialogActions>
        </Dialog>
      )}

      {/* 付费墙弹窗 */}
      <Dialog open={showPaywall} onClose={() => setShowPaywall(false)}>
        <DialogTitle>免费次数已用完</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            您的免费报告次数已用完，登录或订阅后可继续生成诊断报告。
          </Typography>
        </DialogContent>
        <DialogActions sx={{ flexDirection: 'column', gap: 1, px: 3, pb: 2 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={handlePaywallLogin}
            sx={{ backgroundColor: '#4F46E5' }}
          >
            登录账号
          </Button>
          <Button
            variant="outlined"
            fullWidth
            onClick={handlePaywallSubscribe}
            sx={{ borderColor: '#4F46E5', color: '#4F46E5' }}
          >
            订阅会员
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
