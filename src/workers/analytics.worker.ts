// Define explicit transaction and message shapes for type safety across threads
export interface FintechTransaction {
  timestamp: number;
  amount: number;
  assetClass: 'Equities' | 'Fixed Income' | 'Crypto' | 'Commodities' | 'FX';
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  hash: string;
}

export interface WorkerInputMessage {
   action: 'FILTER_CHANGE' | 'LIVE_TICK';
  timeRange: '1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL';
  baseCurrency: 'USD' | 'EUR' | 'GBP' | 'JPY';
}

export interface WorkerOutputMessage {
  processedTimeline: { timestamp: number; value: number }[];
  allocationBreakdown: { name: string; value: number }[];
  totalVolume: number;
}

// Global storage inside the worker instance to persist raw data
let cachedTransactions: FintechTransaction[] = [];

// Helper to generate consistent mock data once to simulate an active ledger
function generateMockLedger(): FintechTransaction[] {
  const records: FintechTransaction[] = [];
  const assetClasses: FintechTransaction['assetClass'][] = ['Equities', 'Fixed Income', 'Crypto', 'Commodities', 'FX'];
  const statuses: FintechTransaction['status'][] = ['COMPLETED', 'PENDING', 'FAILED'];
  
  const now = Date.now();
  const threeMonthsInMs = 90 * 24 * 60 * 60 * 1000;

  for (let i = 0; i < 25000; i++) {
    // Distribute data points backward through time
    const timestamp = now - Math.floor(Math.random() * threeMonthsInMs);
    const amount = parseFloat((Math.random() * 50000 + 100).toFixed(2));
    const assetClass = assetClasses[Math.floor(Math.random() * assetClasses.length)];
    const status = statuses[Math.random() > 0.05 ? 0 : Math.floor(Math.random() * statuses.length)]; // 95% completed
    const hash = Math.random().toString(36).substring(2, 15);

    records.push({ timestamp, amount, assetClass, status, hash });
  }

  // Sort chronologically for smooth timeline graphing
  return records.sort((a, b) => a.timestamp - b.timestamp);
}



self.onmessage = (event: MessageEvent<WorkerInputMessage>) => {
  const { action, timeRange } = event.data;

  if (cachedTransactions.length === 0) {
    cachedTransactions = generateMockLedger();
  }

  // Handle a live transactional streaming tick injection
  if (action === 'LIVE_TICK') {
    const assetClasses: FintechTransaction['assetClass'][] = ['Equities', 'Fixed Income', 'Crypto', 'Commodities', 'FX'];
    
    // Create an incoming institutional order payload
    const liveTx: FintechTransaction = {
      timestamp: Date.now(),
      amount: parseFloat((Math.random() * 85000 + 5000).toFixed(2)), // Higher volume trades
      assetClass: assetClasses[Math.floor(Math.random() * assetClasses.length)],
      status: 'COMPLETED',
      hash: 'live_' + Math.random().toString(36).substring(2, 10)
    };

    cachedTransactions.push(liveTx);
  }

  // --- Start processing loop exactly as before ---
  const now = Date.now();
  let cutoffTimestamp = 0;

  switch (timeRange) {
    case '1D': cutoffTimestamp = now - 24 * 60 * 60 * 1000; break;
    case '1W': cutoffTimestamp = now - 7 * 24 * 60 * 60 * 1000; break;
    case '1M': cutoffTimestamp = now - 30 * 24 * 60 * 60 * 1000; break;
    case '3M': cutoffTimestamp = now - 90 * 24 * 60 * 60 * 1000; break;
    case '1Y': cutoffTimestamp = now - 365 * 24 * 60 * 60 * 1000; break;
    case 'ALL': cutoffTimestamp = 0; break;
  }

  const filteredData = cachedTransactions.filter(tx => tx.timestamp >= cutoffTimestamp && tx.status === 'COMPLETED');

  const allocationMap: Record<string, number> = {};
  let totalVolume = 0;

  filteredData.forEach(tx => {
    allocationMap[tx.assetClass] = (allocationMap[tx.assetClass] || 0) + tx.amount;
    totalVolume += tx.amount;
  });

  const allocationBreakdown = Object.entries(allocationMap).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(2))
  }));

  const bucketSize = timeRange === '1D' ? 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  const timelineMap: Record<number, number> = {};

  filteredData.forEach(tx => {
    const bucketKey = Math.floor(tx.timestamp / bucketSize) * bucketSize;
    timelineMap[bucketKey] = (timelineMap[bucketKey] || 0) + tx.amount;
  });

  const processedTimeline = Object.entries(timelineMap).map(([key, value]) => ({
    timestamp: Number(key),
    value: parseFloat(value.toFixed(2))
  })).sort((a, b) => a.timestamp - b.timestamp);

  self.postMessage({
    processedTimeline,
    allocationBreakdown,
    totalVolume: parseFloat(totalVolume.toFixed(2))
  });
};

