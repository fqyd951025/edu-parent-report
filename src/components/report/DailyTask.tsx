import React from 'react';
import Chip from '@mui/material/Chip';
import type { DailyTask } from '../../types';
import { getSubjectConfig } from '../../constants';
import { getPriorityColor, getPriorityLabel } from '../../utils/reportUtils';

interface DailyTaskProps {
  task: DailyTask;
}

/** 单日任务卡片 */
export const DailyTaskCard: React.FC<DailyTaskProps> = ({ task }) => {
  const subjectConfig = getSubjectConfig(task.subjectId);
  const priorityColor = getPriorityColor(task.priority);

  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-0">
      <div
        className="w-1 h-full min-h-[40px] rounded-full flex-shrink-0"
        style={{ backgroundColor: subjectConfig.color }}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-semibold text-gray-800 truncate">
            {task.taskName}
          </span>
          <span className="text-xs text-gray-400 flex-shrink-0 ml-2 tabular-nums">
            {task.duration}分钟
          </span>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">{task.description}</p>
        <div className="flex items-center gap-2 mt-1">
          <Chip
            label={subjectConfig.name}
            size="small"
            sx={{
              height: '20px',
              fontSize: '11px',
              backgroundColor: subjectConfig.bgColor,
              color: subjectConfig.color,
            }}
          />
          <Chip
            label={getPriorityLabel(task.priority)}
            size="small"
            sx={{
              height: '20px',
              fontSize: '11px',
              backgroundColor: `${priorityColor}15`,
              color: priorityColor,
            }}
          />
        </div>
      </div>
    </div>
  );
};
