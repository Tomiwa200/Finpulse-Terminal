import { useMemo } from 'react';
import BaseChart from './BaseChart';
import type { EChartsOption } from 'echarts';

interface AllocationProps {
  data: { name: string; value: number }[];
  isLoading: boolean;
}

export default function AssetAllocationChart({ data, isLoading }: AllocationProps) {
  const chartOptions: EChartsOption = useMemo(() => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        textStyle: { color: '#f8fafc' }
      },
      legend: {
        orient: 'horizontal',
        bottom: '0',
        textStyle: { color: '#94a3b8', fontSize: 11 },
        itemGap: 12
      },
      series: [
        {
          name: 'Asset Allocation',
          type: 'pie',
          radius: ['45%', '70%'],
          center: ['50%', '42%'],
          avoidLabelOverlap: false,
          itemStyle: { borderRadius: 6, borderColor: '#0f172a', borderWidth: 2 },
          label: { show: false },
          emphasis: {
            label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#f8fafc' }
          },
          color: ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'], // Custom high-contrast layout palette
          data: data
        }
      ]
    };
  }, [data]);

  return <BaseChart options={chartOptions} isLoading={isLoading} />;
}
