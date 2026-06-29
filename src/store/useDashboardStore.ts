import { create } from 'zustand';

export type TimeRange = '1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL';
export type BaseCurrency = 'USD' | 'EUR' | 'GBP' | 'JPY';

interface DashboardState {
  timeRange: TimeRange;
  baseCurrency: BaseCurrency;
  selectedAssetClass: string | null;
  setTimeRange: (range: TimeRange) => void;
  setBaseCurrency: (currency: BaseCurrency) => void;
  setSelectedAssetClass: (assetClass: string | null) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  timeRange: '1M',
  baseCurrency: 'USD',
  selectedAssetClass: null,
  setTimeRange: (timeRange) => set({ timeRange }),
  setBaseCurrency: (baseCurrency) => set({ baseCurrency }),
  setSelectedAssetClass: (selectedAssetClass) => set({ selectedAssetClass }),
}));
