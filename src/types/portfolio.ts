export interface Stock {
  id: string;
  symbol: string;
  name: string;
  sector: string;
  exchange: 'NSE' | 'BSE';
  purchasePrice: number;
  quantity: number;
  currentPrice: number;
  peRatio: number;
  latestEarnings: string;
  lastUpdated: Date;
}

export interface PortfolioMetrics {
  investment: number;
  presentValue: number;
  gainLoss: number;
  gainLossPercentage: number;
  portfolioWeight: number;
}

export interface StockWithMetrics extends Stock {
  metrics: PortfolioMetrics;
}

export interface SectorSummary {
  sector: string;
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
  gainLossPercentage: number;
  stockCount: number;
  stocks: StockWithMetrics[];
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
  timestamp: Date;
}