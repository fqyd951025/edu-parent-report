import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import type { SubjectAnalysis } from '../../types';
import { getSubjectConfig } from '../../constants';

interface RadarChartProps {
  subjectAnalyses: SubjectAnalysis[];
}

/** 雷达图组件 - 展示各科均衡度 */
export const RadarChart: React.FC<RadarChartProps> = ({ subjectAnalyses }) => {
  const option = useMemo(() => {
    const indicator = subjectAnalyses.map((a) => {
      const config = getSubjectConfig(a.subjectId);
      return {
        name: config.name,
        max: 5,
      };
    });

    const values = subjectAnalyses.map((a) => a.score);

    return {
      tooltip: {
        trigger: 'item',
      },
      radar: {
        indicator,
        shape: 'polygon' as const,
        radius: '65%',
        splitNumber: 5,
        axisName: {
          color: '#374151',
          fontSize: 13,
          fontWeight: 500,
        },
        splitArea: {
          areaStyle: {
            color: ['#F9FAFB', '#F3F4F6', '#E5E7EB', '#D1D5DB', '#9CA3AF'],
          },
        },
        splitLine: {
          lineStyle: {
            color: '#E5E7EB',
          },
        },
        axisLine: {
          lineStyle: {
            color: '#D1D5DB',
          },
        },
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: values,
              name: '各科评分',
              symbol: 'circle',
              symbolSize: 6,
              lineStyle: {
                color: '#4F46E5',
                width: 2,
              },
              areaStyle: {
                color: {
                  type: 'radial' as const,
                  x: 0.5,
                  y: 0.5,
                  r: 0.5,
                  colorStops: [
                    { offset: 0, color: 'rgba(79, 70, 229, 0.35)' },
                    { offset: 1, color: 'rgba(79, 70, 229, 0.05)' },
                  ],
                },
              },
              itemStyle: {
                color: '#4F46E5',
              },
            },
          ],
        },
      ],
    };
  }, [subjectAnalyses]);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <h3 className="text-base font-semibold text-gray-800 mb-2">各科均衡度</h3>
      <ReactECharts
        option={option}
        style={{ height: '280px', width: '100%' }}
        opts={{ renderer: 'svg' }}
      />
    </div>
  );
};
