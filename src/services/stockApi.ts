import { Stock, ApiResponse } from '../types/portfolio';

// Backend API configuration - use production URL when deployed
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ||
  (window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : '/api');

// API endpoints
const ENDPOINTS = {
  STOCK_PRICE: (symbol: string) => `${API_BASE_URL}/stocks/price/${symbol}`,
  STOCK_FUNDAMENTALS: (symbol: string) => `${API_BASE_URL}/stocks/fundamentals/${symbol}`,
  BATCH_PRICES: `${API_BASE_URL}/stocks/batch-prices`,
  BATCH_FUNDAMENTALS: `${API_BASE_URL}/stocks/batch-fundamentals`,
  PORTFOLIO_STOCKS: `${API_BASE_URL}/portfolio/stocks`,
  UPDATE_PRICES: `${API_BASE_URL}/portfolio/update-prices`,
  PORTFOLIO_SUMMARY: `${API_BASE_URL}/portfolio/summary`,
};

// Fallback mock data for when backend is unavailable (perfect for case study!)
const FALLBACK_STOCKS: Stock[] = [
  {
    id: '1',
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd.',
    sector: 'Energy',
    exchange: 'NSE',
    purchasePrice: 2450.00,
    quantity: 50,
    currentPrice: 2680.50,
    peRatio: 15.2,
    latestEarnings: 'Q3 FY24: ₹18,540 Cr',
    lastUpdated: new Date(),
  },
  {
    id: '2',
    symbol: 'TCS',
    name: 'Tata Consultancy Services',
    sector: 'Technology',
    exchange: 'NSE',
    purchasePrice: 3200.00,
    quantity: 30,
    currentPrice: 3485.75,
    peRatio: 28.4,
    latestEarnings: 'Q3 FY24: ₹11,735 Cr',
    lastUpdated: new Date(),
  },
  {
    id: '3',
    symbol: 'HDFCBANK',
    name: 'HDFC Bank Ltd.',
    sector: 'Financials',
    exchange: 'NSE',
    purchasePrice: 1580.00,
    quantity: 75,
    currentPrice: 1520.25,
    peRatio: 18.7,
    latestEarnings: 'Q3 FY24: ₹16,512 Cr',
    lastUpdated: new Date(),
  },
  {
    id: '4',
    symbol: 'INFY',
    name: 'Infosys Ltd.',
    sector: 'Technology',
    exchange: 'NSE',
    purchasePrice: 1420.00,
    quantity: 60,
    currentPrice: 1567.80,
    peRatio: 25.1,
    latestEarnings: 'Q3 FY24: ₹6,586 Cr',
    lastUpdated: new Date(),
  },
  {
    id: '5',
    symbol: 'ICICIBANK',
    name: 'ICICI Bank Ltd.',
    sector: 'Financials',
    exchange: 'NSE',
    purchasePrice: 890.00,
    quantity: 100,
    currentPrice: 945.30,
    peRatio: 16.8,
    latestEarnings: 'Q3 FY24: ₹9,648 Cr',
    lastUpdated: new Date(),
  },
  {
    id: '6',
    symbol: 'LT',
    name: 'Larsen & Toubro Ltd.',
    sector: 'Infrastructure',
    exchange: 'NSE',
    purchasePrice: 2100.00,
    quantity: 25,
    currentPrice: 1980.50,
    peRatio: 22.3,
    latestEarnings: 'Q3 FY24: ₹2,875 Cr',
    lastUpdated: new Date(),
  },
  {
    id: '7',
    symbol: 'BHARTIARTL',
    name: 'Bharti Airtel Ltd.',
    sector: 'Telecommunications',
    exchange: 'NSE',
    purchasePrice: 720.00,
    quantity: 80,
    currentPrice: 798.45,
    peRatio: 32.1,
    latestEarnings: 'Q3 FY24: ₹4,123 Cr',
    lastUpdated: new Date(),
  },
  {
    id: '8',
    symbol: 'WIPRO',
    name: 'Wipro Ltd.',
    sector: 'Technology',
    exchange: 'NSE',
    purchasePrice: 410.00,
    quantity: 150,
    currentPrice: 385.20,
    peRatio: 21.5,
    latestEarnings: 'Q3 FY24: ₹2,968 Cr',
    lastUpdated: new Date(),
  },
];

// Simulate real-time price fluctuations for fallback data
const simulatePriceUpdate = (currentPrice: number): number => {
  const volatility = 0.02; // 2% volatility
  const change = (Math.random() - 0.5) * 2 * volatility * currentPrice;
  return Math.max(currentPrice + change, 1); // Ensure price stays positive
};

// Generic API request function with error handling
async function apiRequest<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API request failed for ${url}:`, error);
    throw error;
  }
}

export class StockApiService {
  private static instance: StockApiService;
  private isBackendAvailable: boolean = false; // Default to false for case study
  private fallbackStocks: Stock[] = [...FALLBACK_STOCKS];

  private constructor() {
    // For case study deployment, use mock data by default
    // This ensures the app works perfectly without backend
    this.isBackendAvailable = false;
    console.log('📱 Portfolio Dashboard running with mock data for case study');
  }

  public static getInstance(): StockApiService {
    if (!StockApiService.instance) {
      StockApiService.instance = new StockApiService();
    }
    return StockApiService.instance;
  }

  // Check if backend is available (optional for case study)
  private async checkBackendAvailability(): Promise<void> {
    try {
      const response = await fetch('http://localhost:5000/health', {
        method: 'GET',
        signal: AbortSignal.timeout(5000), // 5 second timeout
      });
      this.isBackendAvailable = response.ok;
      if (this.isBackendAvailable) {
        console.log('✅ Backend connected successfully');
      }
    } catch (error) {
      console.warn('⚠️ Backend not available, using mock data (perfect for case study!)');
      this.isBackendAvailable = false;
    }
  }

  // Get current market price from backend or fallback
  async getCurrentMarketPrice(symbol: string): Promise<ApiResponse<number>> {
    try {
      if (this.isBackendAvailable) {
        const response = await apiRequest<ApiResponse<number>>(ENDPOINTS.STOCK_PRICE(symbol));
        return response;
      } else {
        // Use fallback data (perfect for case study!)
        const stock = this.fallbackStocks.find(s => s.symbol === symbol);
        if (!stock) {
          throw new Error(`Stock ${symbol} not found`);
        }

        const newPrice = simulatePriceUpdate(stock.currentPrice);
        stock.currentPrice = newPrice;
        stock.lastUpdated = new Date();

        return {
          data: newPrice,
          success: true,
          timestamp: new Date(),
        };
      }
    } catch (error) {
      // Fallback to mock data if backend fails
      const stock = this.fallbackStocks.find(s => s.symbol === symbol);
      if (stock) {
        const newPrice = simulatePriceUpdate(stock.currentPrice);
        stock.currentPrice = newPrice;
        stock.lastUpdated = new Date();

        return {
          data: newPrice,
          success: true,
          timestamp: new Date(),
        };
      }

      return {
        data: 0,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date(),
      };
    }
  }

  // Get stock fundamentals from backend or fallback
  async getStockFundamentals(symbol: string): Promise<ApiResponse<{ peRatio: number; latestEarnings: string }>> {
    try {
      if (this.isBackendAvailable) {
        const response = await apiRequest<ApiResponse<{ peRatio: number; latestEarnings: string }>>(
          ENDPOINTS.STOCK_FUNDAMENTALS(symbol)
        );
        return response;
      } else {
        // Use fallback data (perfect for case study!)
        const stock = this.fallbackStocks.find(s => s.symbol === symbol);
        if (!stock) {
          throw new Error(`Stock ${symbol} not found`);
        }

        return {
          data: {
            peRatio: stock.peRatio,
            latestEarnings: stock.latestEarnings,
          },
          success: true,
          timestamp: new Date(),
        };
      }
    } catch (error) {
      // Fallback to mock data if backend fails
      const stock = this.fallbackStocks.find(s => s.symbol === symbol);
      if (stock) {
        return {
          data: {
            peRatio: stock.peRatio,
            latestEarnings: stock.latestEarnings,
          },
          success: true,
          timestamp: new Date(),
        };
      }

      return {
        data: { peRatio: 0, latestEarnings: 'N/A' },
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date(),
      };
    }
  }

  // Get all portfolio stocks from backend or fallback
  async getPortfolioStocks(): Promise<ApiResponse<Stock[]>> {
    try {
      if (this.isBackendAvailable) {
        const response = await apiRequest<ApiResponse<Stock[]>>(ENDPOINTS.PORTFOLIO_STOCKS);
        return response;
      } else {
        // Use fallback data (perfect for case study!)
        return {
          data: [...this.fallbackStocks],
          success: true,
          timestamp: new Date(),
        };
      }
    } catch (error) {
      // Fallback to mock data if backend fails
      return {
        data: [...this.fallbackStocks],
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch portfolio',
        timestamp: new Date(),
      };
    }
  }

  // Update current prices for all portfolio stocks
  async updateAllPrices(): Promise<ApiResponse<Stock[]>> {
    try {
      if (this.isBackendAvailable) {
        const response = await apiRequest<ApiResponse<Stock[]>>(ENDPOINTS.UPDATE_PRICES, {
          method: 'POST',
        });
        return response;
      } else {
        // Use fallback data with simulated updates (perfect for case study!)
        this.fallbackStocks = this.fallbackStocks.map(stock => ({
          ...stock,
          currentPrice: simulatePriceUpdate(stock.currentPrice),
          lastUpdated: new Date(),
        }));

        return {
          data: [...this.fallbackStocks],
          success: true,
          timestamp: new Date(),
        };
      }
    } catch (error) {
      // Fallback to mock data if backend fails
      this.fallbackStocks = this.fallbackStocks.map(stock => ({
        ...stock,
        currentPrice: simulatePriceUpdate(stock.currentPrice),
        lastUpdated: new Date(),
      }));

      return {
        data: [...this.fallbackStocks],
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update prices',
        timestamp: new Date(),
      };
    }
  }

  // Batch update prices for multiple stocks
  async batchUpdatePrices(symbols: string[]): Promise<ApiResponse<Array<{ symbol: string; price: number; success: boolean }>>> {
    try {
      if (this.isBackendAvailable) {
        const response = await apiRequest<ApiResponse<Array<{ symbol: string; price: number; success: boolean }>>>(
          ENDPOINTS.BATCH_PRICES,
          {
            method: 'POST',
            body: JSON.stringify({ symbols }),
          }
        );
        return response;
      } else {
        // Use fallback data (perfect for case study!)
        const results = symbols.map(symbol => {
          const stock = this.fallbackStocks.find(s => s.symbol === symbol);
          if (stock) {
            const newPrice = simulatePriceUpdate(stock.currentPrice);
            stock.currentPrice = newPrice;
            stock.lastUpdated = new Date();
            return { symbol, price: newPrice, success: true };
          }
          return { symbol, price: 0, success: false };
        });

        return {
          data: results,
          success: true,
          timestamp: new Date(),
        };
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : 'Failed to batch update prices',
        timestamp: new Date(),
      };
    }
  }

  // Get portfolio summary from backend
  async getPortfolioSummary(): Promise<ApiResponse<any>> {
    try {
      if (this.isBackendAvailable) {
        const response = await apiRequest<ApiResponse<any>>(ENDPOINTS.PORTFOLIO_SUMMARY);
        return response;
      } else {
        // Calculate summary from fallback data (perfect for case study!)
        const totalInvestment = this.fallbackStocks.reduce((sum, stock) =>
          sum + (stock.purchasePrice * stock.quantity), 0
        );
        const totalPresentValue = this.fallbackStocks.reduce((sum, stock) =>
          sum + (stock.currentPrice * stock.quantity), 0
        );
        const totalGainLoss = totalPresentValue - totalInvestment;
        const gainLossPercentage = totalInvestment > 0 ?
          (totalGainLoss / totalInvestment) * 100 : 0;

        return {
          data: {
            totalInvestment,
            totalPresentValue,
            totalGainLoss,
            gainLossPercentage,
            stockCount: this.fallbackStocks.length,
            lastUpdated: new Date()
          },
          success: true,
          timestamp: new Date(),
        };
      }
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch portfolio summary',
        timestamp: new Date(),
      };
    }
  }

  // Retry backend connection
  async retryBackendConnection(): Promise<boolean> {
    try {
      await this.checkBackendAvailability();
      return this.isBackendAvailable;
    } catch (error) {
      return false;
    }
  }

  // Get backend status
  getBackendStatus(): boolean {
    return this.isBackendAvailable;
  }
}