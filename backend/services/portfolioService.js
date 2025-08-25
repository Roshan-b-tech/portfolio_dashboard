import { getStockPrice, getStockFundamentals, getBatchStockPrices, getBatchStockFundamentals } from './stockDataService.js';

// Portfolio data structure
let PORTFOLIO_STOCKS = [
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

/**
 * Get all portfolio stocks
 * @returns {Promise<Array>} Array of portfolio stocks
 */
export async function getPortfolioStocks() {
    try {
        // Return a copy of the portfolio data
        return [...PORTFOLIO_STOCKS];
    } catch (error) {
        console.error('Error getting portfolio stocks:', error);
        throw new Error('Failed to retrieve portfolio data');
    }
}

/**
 * Update prices for all portfolio stocks using real APIs
 * @returns {Promise<Array>} Updated portfolio stocks
 */
export async function updatePortfolioPrices() {
    try {
        console.log('🔄 Updating portfolio prices...');

        // Get all stock symbols
        const symbols = PORTFOLIO_STOCKS.map(stock => stock.symbol);

        // Batch update prices
        const priceUpdates = await getBatchStockPrices(symbols);

        // Update portfolio with new prices
        PORTFOLIO_STOCKS = PORTFOLIO_STOCKS.map(stock => {
            const priceUpdate = priceUpdates.find(update => update.symbol === stock.symbol);

            if (priceUpdate && priceUpdate.success && priceUpdate.price) {
                return {
                    ...stock,
                    currentPrice: priceUpdate.price,
                    lastUpdated: new Date()
                };
            }

            // If price update failed, keep existing price but update timestamp
            return {
                ...stock,
                lastUpdated: new Date()
            };
        });

        console.log('✅ Portfolio prices updated successfully');
        return [...PORTFOLIO_STOCKS];
    } catch (error) {
        console.error('Error updating portfolio prices:', error);
        throw new Error('Failed to update portfolio prices');
    }
}

/**
 * Update fundamentals for all portfolio stocks
 * @returns {Promise<Array>} Updated portfolio stocks
 */
export async function updatePortfolioFundamentals() {
    try {
        console.log('🔄 Updating portfolio fundamentals...');

        // Get all stock symbols
        const symbols = PORTFOLIO_STOCKS.map(stock => stock.symbol);

        // Batch update fundamentals
        const fundamentalUpdates = await getBatchStockFundamentals(symbols);

        // Update portfolio with new fundamentals
        PORTFOLIO_STOCKS = PORTFOLIO_STOCKS.map(stock => {
            const fundamentalUpdate = fundamentalUpdates.find(update => update.symbol === stock.symbol);

            if (fundamentalUpdate && fundamentalUpdate.success && fundamentalUpdate.fundamentals) {
                return {
                    ...stock,
                    peRatio: fundamentalUpdate.fundamentals.peRatio || stock.peRatio,
                    latestEarnings: fundamentalUpdate.fundamentals.latestEarnings || stock.latestEarnings,
                    lastUpdated: new Date()
                };
            }

            // If fundamental update failed, keep existing data but update timestamp
            return {
                ...stock,
                lastUpdated: new Date()
            };
        });

        console.log('✅ Portfolio fundamentals updated successfully');
        return [...PORTFOLIO_STOCKS];
    } catch (error) {
        console.error('Error updating portfolio fundamentals:', error);
        throw new Error('Failed to update portfolio fundamentals');
    }
}

/**
 * Add new stock to portfolio
 * @param {Object} stockData - Stock data to add
 * @returns {Promise<Object>} Added stock
 */
export async function addStockToPortfolio(stockData) {
    try {
        // Validate required fields
        const requiredFields = ['symbol', 'name', 'sector', 'exchange', 'purchasePrice', 'quantity'];
        for (const field of requiredFields) {
            if (!stockData[field]) {
                throw new Error(`Missing required field: ${field}`);
            }
        }

        // Get current market price and fundamentals
        const [currentPrice, fundamentals] = await Promise.all([
            getStockPrice(stockData.symbol),
            getStockFundamentals(stockData.symbol)
        ]);

        const newStock = {
            id: Date.now().toString(),
            symbol: stockData.symbol.toUpperCase(),
            name: stockData.name,
            sector: stockData.sector,
            exchange: stockData.exchange.toUpperCase(),
            purchasePrice: parseFloat(stockData.purchasePrice),
            quantity: parseInt(stockData.quantity),
            currentPrice: currentPrice || stockData.purchasePrice,
            peRatio: fundamentals?.peRatio || 0,
            latestEarnings: fundamentals?.latestEarnings || 'N/A',
            lastUpdated: new Date(),
        };

        PORTFOLIO_STOCKS.push(newStock);

        console.log(`✅ Added stock ${newStock.symbol} to portfolio`);
        return newStock;
    } catch (error) {
        console.error('Error adding stock to portfolio:', error);
        throw error;
    }
}

/**
 * Update existing stock in portfolio
 * @param {string} symbol - Stock symbol to update
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated stock
 */
export async function updateStockInPortfolio(symbol, updateData) {
    try {
        const stockIndex = PORTFOLIO_STOCKS.findIndex(stock =>
            stock.symbol.toUpperCase() === symbol.toUpperCase()
        );

        if (stockIndex === -1) {
            throw new Error(`Stock ${symbol} not found in portfolio`);
        }

        // Update the stock
        PORTFOLIO_STOCKS[stockIndex] = {
            ...PORTFOLIO_STOCKS[stockIndex],
            ...updateData,
            lastUpdated: new Date()
        };

        console.log(`✅ Updated stock ${symbol} in portfolio`);
        return PORTFOLIO_STOCKS[stockIndex];
    } catch (error) {
        console.error('Error updating stock in portfolio:', error);
        throw error;
    }
}

/**
 * Remove stock from portfolio
 * @param {string} symbol - Stock symbol to remove
 * @returns {Promise<boolean>} Success status
 */
export async function removeStockFromPortfolio(symbol) {
    try {
        const stockIndex = PORTFOLIO_STOCKS.findIndex(stock =>
            stock.symbol.toUpperCase() === symbol.toUpperCase()
        );

        if (stockIndex === -1) {
            throw new Error(`Stock ${symbol} not found in portfolio`);
        }

        const removedStock = PORTFOLIO_STOCKS.splice(stockIndex, 1)[0];

        console.log(`✅ Removed stock ${symbol} from portfolio`);
        return true;
    } catch (error) {
        console.error('Error removing stock from portfolio:', error);
        throw error;
    }
}

/**
 * Get portfolio statistics
 * @returns {Promise<Object>} Portfolio statistics
 */
export async function getPortfolioStats() {
    try {
        const portfolio = await getPortfolioStocks();

        const totalInvestment = portfolio.reduce((sum, stock) =>
            sum + (stock.purchasePrice * stock.quantity), 0
        );

        const totalPresentValue = portfolio.reduce((sum, stock) =>
            sum + (stock.currentPrice * stock.quantity), 0
        );

        const totalGainLoss = totalPresentValue - totalInvestment;
        const gainLossPercentage = totalInvestment > 0 ?
            (totalGainLoss / totalInvestment) * 100 : 0;

        return {
            totalInvestment,
            totalPresentValue,
            totalGainLoss,
            gainLossPercentage,
            stockCount: portfolio.length,
            lastUpdated: new Date()
        };
    } catch (error) {
        console.error('Error getting portfolio stats:', error);
        throw new Error('Failed to retrieve portfolio statistics');
    }
}

/**
 * Search stocks in portfolio
 * @param {string} query - Search query
 * @returns {Promise<Array>} Matching stocks
 */
export async function searchPortfolioStocks(query) {
    try {
        const portfolio = await getPortfolioStocks();
        const searchTerm = query.toLowerCase();

        return portfolio.filter(stock =>
            stock.symbol.toLowerCase().includes(searchTerm) ||
            stock.name.toLowerCase().includes(searchTerm) ||
            stock.sector.toLowerCase().includes(searchTerm)
        );
    } catch (error) {
        console.error('Error searching portfolio stocks:', error);
        throw new Error('Failed to search portfolio stocks');
    }
} 