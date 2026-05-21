import React from 'react';
import Typography from '@mui/material/Typography';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Button from '@mui/material/Button';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { QUESTIONS } from '../../constants';
import { useStudentStore } from '../../stores/useStudentStore';

interface StepLearningHabitProps {
  onSubmit: () => void;
  onBack: () => void;
}

/** 第3步：学习习惯问卷 */
export const StepLearningHabit: React.FC<StepLearningHabitProps> = ({ onSubmit, onBack }) => {
  const { questionAnswers, setQuestionAnswer } = useStudentStore();

  const getAnswer = (questionId: string): number => {
    return questionAnswers.find((q) => q.questionId === questionId)?.answer ?? 0;
  };

  const allAnswered = QUESTIONS.every((q) => getAnswer(q.id) > 0);

  return (
    <div className="px-4 py-6 space-y-6">
      <div className="text-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">学习习惯问卷</h2>
        <p className="text-sm text-gray-500 mt-1">
          请根据孩子实际情况选择最符合的选项
        </p>
      </div>

      <div className="space-y-5">
        {QUESTIONS.map((question, qIndex) => {
          const currentAnswer = getAnswer(question.id);

          return (
            <div
              key={question.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <Typography variant="body1" fontWeight={600} sx={{ mb: 1.5 }}>
                <span className="text-primary-500 mr-1">{qIndex + 1}.</span>
                {question.text}
              </Typography>
              <RadioGroup
                value={currentAnswer || ''}
                onChange={(e) => setQuestionAnswer(question.id, Number(e.target.value))}
              >
                {question.options.map((option, index) => (
                  <FormControlLabel
                    key={index}
                    value={index + 1}
                    control={
                      <Radio
                        size="small"
                        sx={{
                          '&.Mui-checked': {
                            color: '#4F46E5',
                          },
                        }}
                      />
                    }
                    label={
                      <Typography variant="body2" color="text.secondary">
                        {option}
                      </Typography>
                    }
                    sx={{
                      m: 0,
                      py: 0.5,
                      '& .MuiFormControlLabel-label': {
                        fontSize: '14px',
                      },
                    }}
                  />
                ))}
              </RadioGroup>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mt-6">
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={onBack}
          sx={{
            flex: 1,
            py: 1.5,
            borderColor: '#D1D5DB',
            color: '#6B7280',
            '&:hover': { borderColor: '#9CA3AF', backgroundColor: '#F9FAFB' },
          }}
        >
          上一步
        </Button>
        <Button
          variant="contained"
          onClick={onSubmit}
          disabled={!allAnswered}
          sx={{
            flex: 2,
            py: 1.5,
            fontSize: '16px',
            backgroundColor: allAnswered ? '#4F46E5' : '#E5E7EB',
            '&:hover': { backgroundColor: allAnswered ? '#4338CA' : '#E5E7EB' },
          }}
        >
          生成报告
        </Button>
      </div>
    </div>
  );
};
