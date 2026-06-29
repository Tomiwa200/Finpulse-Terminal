import { useEffect, useState, useRef } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { type WorkerOutputMessage } from '../workers/analytics.worker';

export function useAnalyticsWorker() {
  const { timeRange, baseCurrency } = useDashboardStore();
  const [data, setData] = useState<WorkerOutputMessage | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    setIsLoading(true);

    workerRef.current = new Worker(
      new URL('../workers/analytics.worker.ts', import.meta.url),
      { type: 'module' }
    );

    workerRef.current.onmessage = (event: MessageEvent<WorkerOutputMessage>) => {
      setData(event.data);
      setIsLoading(false);
    };

    // Initialize with standard user filter changes action
    workerRef.current.postMessage({ action: 'FILTER_CHANGE', timeRange, baseCurrency });

    // Enterprise Real-Time Interval Simulation Layer
    const streamingInterval = setInterval(() => {
      if (workerRef.current && !isLoading) {
        workerRef.current.postMessage({
          action: 'LIVE_TICK',
          timeRange,
          baseCurrency
        });
      }
    }, 1500); // Inject new institutional trades every 1500ms

    return () => {
      clearInterval(streamingInterval);
      if (workerRef.current) {
        workerRef.current.terminate();
      }
    };
  }, [timeRange, baseCurrency]);

  return { data, isLoading };
}
