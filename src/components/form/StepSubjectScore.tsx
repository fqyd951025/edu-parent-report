import React from 'react';
import Typography from '@mui/material/Typography';
import Slider from '@mui/material/Slider';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useStudentStore } from '../../stores/useStudentStore';
import { SUBJECTS, PRIMARY_LOW_SUBJECTS, getSubjectsForPhase, getSubjectConfig } from '../../constants';
import { SCORE_LABELS } from '../../constants';
import type { SubjectId, ScoreLevel } from '../../types';

interface StepSubjectScoreProps {
  onNext: () => void;
  onBack: () => void;
}

/** 第2步：各科成绩自评 */
export const StepSubjectScore: React.FC<StepSubjectScoreProps> = ({ onNext, onBack }) => {
  const { gradeLevel, subjectScores, setSubjectScore } = useStudentStore();

  // 根据年级获取可用科目
  const availableSubjects = gradeLevel
    ? getSubjectsForPhase(
        gradeLevel <= 2 ? 'primary-low' : gradeLevel <= 4 ? 'primary-mid' : gradeLevel <= 6 ? 'primary-high' : 'junior',
      )
    : SUBJECTS.map((s) => s.id);

  const getScore = (subjectId: SubjectId): number => {
    return subjectScores.find((s) => s.subjectId === subjectId)?.score ?? 3;
  };

  const allScored = availableSubjects.every(
    (id) => subjectScores.some((s) => s.subjectId === id),
  );

  return (
    <div className="px-4 py-6 space-y-6">
      <div className="text-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">各科成绩自评</h2>
        <p className="text-sm text-gray-500 mt-1">请根据孩子日常表现，为每科打分</p>
      </div>

      <div className="space-y-5">
        {availableSubjects.map((subjectId) => {
          const config = getSubjectConfig(subjectId);
          const score = getScore(subjectId);

          return (
            <div
              key={subjectId}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{config.icon}</span>
                  <Typography variant="body1" fontWeight={600}>
                    {config.name}
                  </Typography>
                </div>
                <Typography
                  variant="body2"
                  sx={{
                    color: score >= 4 ? '#10B981' : score >= 3 ? '#F59E0B' : '#EF4444',
                    fontWeight: 600,
                  }}
                >
                  {SCORE_LABELS[score] || '一般'}
                </Typography>
              </div>
              <Slider
                value={score}
                onChange={(_, value) => setSubjectScore(subjectId, value as number)}
                min={1}
                max={5}
                step={1}
                marks={[
                  { value: 1, label: '很差' },
                  { value: 2, label: '较差' },
                  { value: 3, label: '一般' },
                  { value: 4, label: '较好' },
                  { value: 5, label: '很好' },
                ]}
                sx={{
                  color: score >= 4 ? '#10B981' : score >= 3 ? '#F59E0B' : '#4F46E5',
                  '& .MuiSlider-markLabel': {
                    fontSize: '11px',
                  },
                }}
              />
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
          endIcon={<ArrowForwardIcon />}
          onClick={onNext}
          sx={{
            flex: 2,
            py: 1.5,
            fontSize: '16px',
            backgroundColor: '#4F46E5',
            '&:hover': { backgroundColor: '#4338CA' },
          }}
        >
          下一步
        </Button>
      </div>
    </div>
  );
};
