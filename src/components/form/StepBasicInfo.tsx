import React from 'react';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { GRADE_OPTIONS } from '../../constants';
import { useStudentStore } from '../../stores/useStudentStore';
import type { GradeLevel } from '../../types';

interface StepBasicInfoProps {
  onNext: () => void;
}

/** 第1步：基本信息 */
export const StepBasicInfo: React.FC<StepBasicInfoProps> = ({ onNext }) => {
  const { childName, gradeLevel, setChildName, setGradeLevel } = useStudentStore();

  const handleNext = () => {
    if (!childName.trim() || !gradeLevel) return;
    onNext();
  };

  const canNext = childName.trim().length > 0 && gradeLevel !== null;

  return (
    <div className="px-4 py-6 space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">基本信息</h2>
        <p className="text-sm text-gray-500 mt-1">请填写孩子的基本资料</p>
      </div>

      <TextField
        label="孩子的姓名（昵称）"
        value={childName}
        onChange={(e) => setChildName(e.target.value)}
        fullWidth
        placeholder="例如：小明"
        variant="outlined"
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
      />

      <TextField
        label="年级"
        value={gradeLevel ?? ''}
        onChange={(e) => setGradeLevel(Number(e.target.value) as GradeLevel)}
        select
        fullWidth
        variant="outlined"
        placeholder="请选择年级"
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
      >
        {GRADE_OPTIONS.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>

      <Button
        variant="contained"
        fullWidth
        endIcon={<ArrowForwardIcon />}
        disabled={!canNext}
        onClick={handleNext}
        sx={{
          mt: 4,
          py: 1.5,
          fontSize: '16px',
          backgroundColor: canNext ? '#4F46E5' : '#E5E7EB',
          '&:hover': { backgroundColor: canNext ? '#4338CA' : '#E5E7EB' },
        }}
      >
        下一步
      </Button>
    </div>
  );
};
