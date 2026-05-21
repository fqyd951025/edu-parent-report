import React from 'react';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';

interface FormStepperProps {
  activeStep: number;
  steps?: string[];
}

const DEFAULT_STEPS = ['基本信息', '各科成绩', '学习习惯'];

/** 步骤条容器 */
export const FormStepper: React.FC<FormStepperProps> = ({
  activeStep,
  steps = DEFAULT_STEPS,
}) => {
  return (
    <Stepper
      activeStep={activeStep}
      alternativeLabel
      sx={{
        '& .MuiStepLabel-label': {
          fontSize: '13px',
          fontWeight: 500,
        },
        '& .MuiStepLabel-label.Mui-active': {
          color: '#4F46E5',
          fontWeight: 600,
        },
        '& .MuiStepLabel-label.Mui-completed': {
          color: '#10B981',
        },
        '& .MuiStepIcon-root.Mui-active': {
          color: '#4F46E5',
        },
        '& .MuiStepIcon-root.Mui-completed': {
          color: '#10B981',
        },
      }}
    >
      {steps.map((label) => (
        <Step key={label}>
          <StepLabel>{label}</StepLabel>
        </Step>
      ))}
    </Stepper>
  );
};
