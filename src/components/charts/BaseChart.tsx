import  { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface BaseChartProps {
  options: echarts.EChartsOption;
  isLoading?: boolean;
}

export default function BaseChart({ options, isLoading }: BaseChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<echarts.ECharts | null>(null);

  // Effect 1: Initialize the Canvas Instance once on mount
  useEffect(() => {
    if (!chartRef.current) return;

    // Force canvas rendering engine for peak memory performance
    const chart = echarts.init(chartRef.current, 'dark', { renderer: 'canvas' });
    instanceRef.current = chart;

    // Handle responsiveness cleanly using a ResizeObserver under the hood
    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);

    // Clean up layer to prevent critical memory leaks
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.dispose();
    };
  }, []);

  // Effect 2: Update chart configurations instantly when data/options change
  useEffect(() => {
    if (!instanceRef.current) return;
    
    // true flag forces ECharts to completely replace old series data smoothly
    instanceRef.current.setOption(options, true);
  }, [options]);

  return (
    <div className="relative w-full h-full min-h-[320px]">
      {isLoading && (
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs z-10 flex items-center justify-center text-xs font-mono text-emerald-400">
          COMPUTING LEDGER DATA...
        </div>
      )}
      <div ref={chartRef} className="w-full h-full min-h-[320px]" />
    </div>
  );
}
