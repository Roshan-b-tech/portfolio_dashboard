import { useState, useEffect, useCallback } from 'react';
import { Stock, StockWithMetrics } from '../types/portfolio';
import { StockApiService } from '../services/stockApi';
import { getStocksWithMetrics } from '../utils/portfolioCalculations';

interface UsePortfolioDataReturn {
  stocks: StockWithMetrics[];
  isLoading: boolean;
  error: string | null;
  isUpdating: boolean;
  lastUpdated: Date | null;
  refreshData: () => Promise<void>;
}

export const usePortfolioData = (): UsePortfolioDataReturn => {
  const [stocks, setStocks] = useState<StockWithMetrics[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const apiService = StockApiService.getInstance();

  const fetchInitialData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiService.getPortfolioStocks();
      if (response.success) {
        const stocksWithMetrics = getStocksWithMetrics(response.data);
        setStocks(stocksWithMetrics);
        setLastUpdated(new Date());
      } else {
        setError(response.error || 'Failed to fetch portfolio data');
      }
    } catch (err) {
      setError('Unexpected error occurred while fetching data');
      console.error('Portfolio data fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [apiService]);

  const updatePrices = useCallback(async () => {
    if (stocks.length === 0) return;

    setIsUpdating(true);
    try {
      const response = await apiService.updateAllPrices();
      if (response.success) {
        const stocksWithMetrics = getStocksWithMetrics(response.data);
        setStocks(stocksWithMetrics);
        setLastUpdated(new Date());
      } else {
        console.error('Failed to update prices:', response.error);
      }
    } catch (err) {
      console.error('Price update error:', err);
    } finally {
      setIsUpdating(false);
    }
  }, [apiService, stocks.length]);

  const refreshData = useCallback(async () => {
    await fetchInitialData();
  }, [fetchInitialData]);

  // Initial data fetch
  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  // Set up periodic price updates (every 15 seconds)
  useEffect(() => {
    if (stocks.length === 0) return;

    const interval = setInterval(updatePrices, 15000);
    return () => clearInterval(interval);
  }, [updatePrices, stocks.length]);

  return {
    stocks,
    isLoading,
    error,
    isUpdating,
    lastUpdated,
    refreshData,
  };
};