import { Stock, PortfolioMetrics, StockWithMetrics, SectorSummary } from '../types/portfolio';

export const calculatePortfolioMetrics = (stock: Stock, totalPortfolioValue: number): PortfolioMetrics => {
  const investment = stock.purchasePrice * stock.quantity;
  const presentValue = stock.currentPrice * stock.quantity;
  const gainLoss = presentValue - investment;
  const gainLossPercentage = investment > 0 ? (gainLoss / investment) * 100 : 0;
  const portfolioWeight = totalPortfolioValue > 0 ? (presentValue / totalPortfolioValue) * 100 : 0;

  return {
    investment,
    presentValue,
    gainLoss,
    gainLossPercentage,
    portfolioWeight,
  };
};

export const calculateTotalPortfolioValue = (stocks: Stock[]): number => {
  return stocks.reduce((total, stock) => total + (stock.currentPrice * stock.quantity), 0);
};

export const getStocksWithMetrics = (stocks: Stock[]): StockWithMetrics[] => {
  const totalPortfolioValue = calculateTotalPortfolioValue(stocks);
  
  return stocks.map(stock => ({
    ...stock,
    metrics: calculatePortfolioMetrics(stock, totalPortfolioValue),
  }));
};

export const groupBySector = (stocksWithMetrics: StockWithMetrics[]): SectorSummary[] => {
  const sectorMap = new Map<string, StockWithMetrics[]>();

  // Group stocks by sector
  stocksWithMetrics.forEach(stock => {
    const sector = stock.sector;
    if (!sectorMap.has(sector)) {
      sectorMap.set(sector, []);
    }
    sectorMap.get(sector)!.push(stock);
  });

  // Calculate sector summaries
  const sectorSummaries: SectorSummary[] = [];

  sectorMap.forEach((stocks, sector) => {
    const totalInvestment = stocks.reduce((sum, stock) => sum + stock.metrics.investment, 0);
    const totalPresentValue = stocks.reduce((sum, stock) => sum + stock.metrics.presentValue, 0);
    const totalGainLoss = totalPresentValue - totalInvestment;
    const gainLossPercentage = totalInvestment > 0 ? (totalGainLoss / totalInvestment) * 100 : 0;

    sectorSummaries.push({
      sector,
      totalInvestment,
      totalPresentValue,
      totalGainLoss,
      gainLossPercentage,
      stockCount: stocks.length,
      stocks,
    });
  });

  // Sort by total present value (descending)
  return sectorSummaries.sort((a, b) => b.totalPresentValue - a.totalPresentValue);
};

export const formatCurrency = (amount: number, currency: string = '₹'): string => {
  return `${currency}${Math.abs(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatPercentage = (percentage: number): string => {
  return `${percentage >= 0 ? '+' : ''}${percentage.toFixed(2)}%`;
};