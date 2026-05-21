import React, { Suspense } from 'react';
import type { SubjectAnalysis } from '../../types';

const RadarChart = React.lazy(() =>
  import('./RadarChart').then((mod) => ({ default: mod.RadarChart }))
);

interface RadarChartLazyProps {
  subjectAnalyses: SubjectAnalysis[];
}

/** 雷达图懒加载包装器 */
export const RadarChartLazy: React.FC<RadarChartLazyProps> = ({ subjectAnalyses }) => {
  return (
    <Suspense
      fallback={
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="h-[280px] flex items-center justify-center">
            <div className="animate-pulse text-gray-400">加载图表中...</div>
          </div>
        </div>
      }
    >
      <RadarChart subjectAnalyses={subjectAnalyses} />
    </Suspense>
  );
};
