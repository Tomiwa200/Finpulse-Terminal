import  { useMemo } from 'react';
import BaseChart from './BaseChart';
import { useDashboardStore } from '../../store/useDashboardStore';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';

interface TimelineProps {
  data: { timestamp: number; value: number }[];
  isLoading: boolean;
}

export default function VolumeTimelineChart({ data, isLoading }: TimelineProps) {
  const { baseCurrency } = useDashboardStore();

  const chartOptions: EChartsOption = useMemo(() => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#f8fafc' },
        valueFormatter: (value: any) => `${baseCurrency} ${Number(value).toLocaleString()}`
      },
      grid: { left: '4%', right: '4%', bottom: '10%', top: '10%', containLabel: true },
      xAxis: {
        type: 'category' as const,
        data: data.map(item => {
          const date = new Date(item.timestamp);
          return `${date.getMonth() + 1}/${date.getDate()}`;
        }),
        axisLine: { lineStyle: { color: '#334155' } },
        axisLabel: { color: '#94a3b8', fontSize: 10 }
      },
      yAxis: {
        type: 'value' as const,
        splitLine: { lineStyle: { color: '#1e293b' } },
        axisLabel: { color: '#94a3b8', fontSize: 10 }
      },
      series: [
        {
          name: 'Transaction Volume',
          type: 'line' as const,
          smooth: true,
          showSymbol: false,
          data: data.map(item => item.value),
          itemStyle: { color: '#10b981' }, // Emerald theme
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(16, 185, 129, 0.25)' },
              { offset: 1, color: 'rgba(16, 185, 129, 0)' }
            ])
          }
        }
      ]
    };
  }, [data, baseCurrency]);

  return <BaseChart options={chartOptions} isLoading={isLoading} />;
}
