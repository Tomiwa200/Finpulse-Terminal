import { useDashboardStore, type TimeRange, type BaseCurrency } from './store/useDashboardStore';
import { useAnalyticsWorker } from './hooks/useAnalyticsWorker'; // Import our multi-thread connection layer
import VolumeTimelineChart from './components/charts/VolumeTimelineChart';
import AssetAllocationChart from './components/charts/AssetAllocationChart';
import { Wallet, BarChart3, Layers, ShieldAlert, Activity } from 'lucide-react';

export default function App() {
  const { timeRange, baseCurrency, setTimeRange, setBaseCurrency } = useDashboardStore();
  
  // Connect directly to the background Web Worker thread computations
  const { data, isLoading } = useAnalyticsWorker();

  const ranges: TimeRange[] = ['1D', '1W', '1M', '3M', '1Y', 'ALL'];
  const currencies: BaseCurrency[] = ['USD', 'EUR', 'GBP', 'JPY'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased">
      {/* Header component unchanged... */}
      <header className="border-b border-slate-800 bg-slate-900/50 px-6 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
            <Wallet className="h-6 w-6 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">FinPulse Terminal</h1>
            <p className="text-xs text-slate-400">Institutional Portfolio Analytics</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-lg">
            {currencies.map((curr) => (
              <button
                key={curr}
                onClick={() => setBaseCurrency(curr)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  baseCurrency === curr ? 'bg-slate-800 text-emerald-400 shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>

          <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-lg">
            {ranges.map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  timeRange === range ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Layout Grid */}
      <main className="flex-1 p-6 grid grid-cols-1 xl:grid-cols-4 gap-6 max-w-[1600px] w-full mx-auto">
        
        {/* Left Rails Info Widgets */}
        <section className="xl:col-span-1 flex flex-col gap-4">
          <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
            <BarChart3 className="text-emerald-400 h-8 w-8" />
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Filtered Volume</p>
              <h3 className="text-2xl font-bold tracking-tight mt-0.5">
                {isLoading ? 'Computing...' : `${baseCurrency} ${data?.totalVolume.toLocaleString()}`}
              </h3>
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
            <Layers className="text-blue-400 h-8 w-8" />
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Asset Holdings</p>
              <h3 className="text-2xl font-bold tracking-tight mt-0.5">5 Core Classes</h3>
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl flex items-center gap-4">
            <ShieldAlert className="text-rose-400 h-8 w-8" />
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">System Diagnostics</p>
              <h3 className="text-sm font-mono text-emerald-400 mt-1 flex items-center gap-1.5">
                <Activity className="h-4 w-4 animate-pulse" /> 25k Threads Isolated
              </h3>
            </div>
          </div>
        </section>

        {/* Multi-Chart Analytics Grid Space */}
        <section className="xl:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Timeline (Spans 2 columns) */}
          <div className="md:col-span-2 bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4">Transaction Velocity Profile</h4>
            <div className="flex-1 min-h-[320px]">
              <VolumeTimelineChart data={data?.processedTimeline || []} isLoading={isLoading} />
            </div>
          </div>

          {/* Allocation Breakdown (Spans 1 column) */}
          <div className="md:col-span-1 bg-slate-900/40 border border-slate-800 rounded-xl p-5 flex flex-col">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4">Capital Class Concentration</h4>
            <div className="flex-1 min-h-[320px]">
              <AssetAllocationChart data={data?.allocationBreakdown || []} isLoading={isLoading} />
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
