import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import { useReportStore } from '../stores/useReportStore';
import { useAuthStore } from '../stores/useAuthStore';
import { EmptyState } from '../components/common/EmptyState';
import { getSubjectConfig } from '../constants';
import { getPriorityColor, getPriorityLabel } from '../utils/reportUtils';
import type { DailyTask } from '../types';

/** 每周追踪更新页 */
export const TrackingPage: React.FC = () => {
  const { reportId } = useParams<{ reportId: string }>();
  const navigate = useNavigate();
  const { currentReport, loadReport } = useReportStore();
  const authStore = useAuthStore();
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (reportId) {
      loadReport(reportId);
    }
  }, [reportId, loadReport]);

  // 检查订阅权限
  const hasAccess = authStore.hasSubscriptionAccess();

  useEffect(() => {
    if (currentReport && !hasAccess) {
      // 追踪功能需付费
    }
  }, [currentReport, hasAccess]);

  if (!currentReport) {
    return (
      <EmptyState
        icon="📊"
        title="暂无追踪数据"
        description="请先生成一份诊断报告"
        actionLabel="返回首页"
        onAction={() => navigate('/')}
      />
    );
  }

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
        <span className="text-5xl mb-4">🔒</span>
        <Typography variant="h6" sx={{ mb: 1, color: '#374151' }}>
          追踪功能需订阅
        </Typography>
        <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 3, textAlign: 'center' }}>
          升级为会员后可使用学习进度追踪功能
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/subscribe')}
          sx={{ backgroundColor: '#4F46E5' }}
        >
          立即订阅
        </Button>
      </div>
    );
  }

  const report = currentReport;
  const tasks = report.weeklyPlan.dailyTasks;

  const toggleTask = (taskKey: string) => {
    setCompletedTasks((prev) => {
      const next = new Set(prev);
      if (next.has(taskKey)) {
        next.delete(taskKey);
      } else {
        next.add(taskKey);
      }
      return next;
    });
  };

  const completedCount = completedTasks.size;
  const totalCount = tasks.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // 按天分组
  const grouped: Record<string, DailyTask[]> = {};
  const dayOrder = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  for (const day of dayOrder) {
    const dayTasks = tasks.filter((t) => t.day === day);
    if (dayTasks.length > 0) {
      grouped[day] = dayTasks;
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* 进度概览 */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-400 px-6 py-6 text-white">
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          📈 {report.weeklyPlan.weekLabel}学习追踪
        </Typography>
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-white/20 rounded-full h-3">
            <div
              className="bg-white rounded-full h-3 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm font-semibold tabular-nums">{progress}%</span>
        </div>
        <Typography variant="caption" sx={{ opacity: 0.8, mt: 0.5, display: 'block' }}>
          已完成 {completedCount}/{totalCount} 项任务
        </Typography>
      </div>

      {/* 任务列表 */}
      <div className="px-4 pt-4 space-y-4">
        {Object.entries(grouped).map(([day, dayTasks]) => (
          <Card
            key={day}
            sx={{ borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography variant="body1" fontWeight={600} sx={{ mb: 2 }}>
                {day}
              </Typography>
              {dayTasks.map((task, i) => {
                const taskKey = `${day}-${i}`;
                const isCompleted = completedTasks.has(taskKey);
                const subjectConfig = getSubjectConfig(task.subjectId);

                return (
                  <div
                    key={taskKey}
                    className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0"
                    onClick={() => toggleTask(taskKey)}
                    style={{ cursor: 'pointer' }}
                  >
                    <Checkbox
                      checked={isCompleted}
                      size="small"
                      sx={{
                        mt: -0.5,
                        color: '#D1D5DB',
                        '&.Mui-checked': { color: '#10B981' },
                      }}
                    />
                    <div className={`flex-1 ${isCompleted ? 'opacity-50' : ''}`}>
                      <div className="flex items-center gap-2 mb-0.5">
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          sx={{
                            textDecoration: isCompleted ? 'line-through' : 'none',
                          }}
                        >
                          {task.taskName}
                        </Typography>
                        <span
                          className="text-xs px-1.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: subjectConfig.bgColor,
                            color: subjectConfig.color,
                            fontSize: '11px',
                          }}
                        >
                          {subjectConfig.name}
                        </span>
                      </div>
                      <Typography variant="caption" color="text.secondary">
                        {task.duration}分钟 · {task.description}
                      </Typography>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
