import React from 'react';
import Typography from '@mui/material/Typography';
import type { DailyTask } from '../../types';
import { DailyTaskCard } from './DailyTask';
import { groupTasksByDay } from '../../utils/reportUtils';

interface WeeklyPlanProps {
  dailyTasks: DailyTask[];
  weekLabel: string;
  goals: string[];
  totalMinutes: number;
}

/** 每周学习计划 */
export const WeeklyPlan: React.FC<WeeklyPlanProps> = ({
  dailyTasks,
  weekLabel,
  goals,
  totalMinutes,
}) => {
  const grouped = groupTasksByDay(dailyTasks);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      {/* 标题 */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-gray-800">
          📅 {weekLabel}学习计划
        </h3>
        <Typography variant="body2" color="text.secondary" className="tabular-nums">
          共{totalMinutes}分钟
        </Typography>
      </div>

      {/* 本周目标 */}
      <div className="bg-primary-50 rounded-xl p-3 mb-4">
        <Typography variant="body2" fontWeight={600} sx={{ color: '#4F46E5', mb: 0.5 }}>
          本周目标
        </Typography>
        {goals.map((goal, i) => (
          <Typography key={i} variant="body2" sx={{ color: '#6B7280', pl: 1, mb: 0.3 }}>
            {i + 1}. {goal}
          </Typography>
        ))}
      </div>

      {/* 每日任务 */}
      <div className="space-y-3">
        {Object.entries(grouped).map(([day, tasks]) => (
          <div key={day}>
            <Typography
              variant="body2"
              fontWeight={600}
              sx={{ color: '#374151', mb: 1 }}
            >
              {day}
            </Typography>
            <div className="pl-2">
              {tasks.map((task, i) => (
                <DailyTaskCard key={`${day}-${i}`} task={task} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
