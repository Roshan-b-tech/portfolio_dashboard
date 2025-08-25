import express from 'express';
import { getPortfolioStocks, updatePortfolioPrices } from '../services/portfolioService.js';
import { validatePortfolioData } from '../middleware/validation.js';

const router = express.Router();

// Get all portfolio stocks with current data
router.get('/stocks', async (req, res, next) => {
    try {
        const portfolio = await getPortfolioStocks();

        res.json({
            success: true,
            data: portfolio,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Update prices for all portfolio stocks
router.post('/update-prices', async (req, res, next) => {
    try {
        const updatedPortfolio = await updatePortfolioPrices();

        res.json({
            success: true,
            data: updatedPortfolio,
            message: 'Portfolio prices updated successfully',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Get portfolio summary and metrics
router.get('/summary', async (req, res, next) => {
    try {
        const portfolio = await getPortfolioStocks();

        // Calculate portfolio metrics
        const totalInvestment = portfolio.reduce((sum, stock) =>
            sum + (stock.purchasePrice * stock.quantity), 0
        );

        const totalPresentValue = portfolio.reduce((sum, stock) =>
            sum + (stock.currentPrice * stock.quantity), 0
        );

        const totalGainLoss = totalPresentValue - totalInvestment;
        const gainLossPercentage = totalInvestment > 0 ?
            (totalGainLoss / totalInvestment) * 100 : 0;

        // Group by sector
        const sectorMap = new Map();
        portfolio.forEach(stock => {
            if (!sectorMap.has(stock.sector)) {
                sectorMap.set(stock.sector, []);
            }
            sectorMap.get(stock.sector).push(stock);
        });

        const sectorSummaries = Array.from(sectorMap.entries()).map(([sector, stocks]) => {
            const sectorInvestment = stocks.reduce((sum, stock) =>
                sum + (stock.purchasePrice * stock.quantity), 0
            );
            const sectorPresentValue = stocks.reduce((sum, stock) =>
                sum + (stock.currentPrice * stock.quantity), 0
            );
            const sectorGainLoss = sectorPresentValue - sectorInvestment;
            const sectorGainLossPercentage = sectorInvestment > 0 ?
                (sectorGainLoss / sectorInvestment) * 100 : 0;

            return {
                sector,
                totalInvestment: sectorInvestment,
                totalPresentValue: sectorPresentValue,
                totalGainLoss: sectorGainLoss,
                gainLossPercentage: sectorGainLossPercentage,
                stockCount: stocks.length,
                stocks: stocks.map(stock => ({
                    ...stock,
                    metrics: {
                        investment: stock.purchasePrice * stock.quantity,
                        presentValue: stock.currentPrice * stock.quantity,
                        gainLoss: (stock.currentPrice * stock.quantity) - (stock.purchasePrice * stock.quantity),
                        gainLossPercentage: ((stock.currentPrice - stock.purchasePrice) / stock.purchasePrice) * 100,
                        portfolioWeight: ((stock.currentPrice * stock.quantity) / totalPresentValue) * 100
                    }
                }))
            };
        });

        // Sort sectors by total present value
        sectorSummaries.sort((a, b) => b.totalPresentValue - a.totalPresentValue);

        const summary = {
            totalInvestment,
            totalPresentValue,
            totalGainLoss,
            gainLossPercentage,
            stockCount: portfolio.length,
            sectorCount: sectorSummaries.length,
            sectorSummaries
        };

        res.json({
            success: true,
            data: summary,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Get specific stock details
router.get('/stocks/:symbol', async (req, res, next) => {
    try {
        const { symbol } = req.params;
        const portfolio = await getPortfolioStocks();

        const stock = portfolio.find(s =>
            s.symbol.toUpperCase() === symbol.toUpperCase()
        );

        if (!stock) {
            return res.status(404).json({
                success: false,
                error: `Stock ${symbol} not found in portfolio`
            });
        }

        // Calculate metrics for this stock
        const totalPortfolioValue = portfolio.reduce((sum, s) =>
            sum + (s.currentPrice * s.quantity), 0
        );

        const metrics = {
            investment: stock.purchasePrice * stock.quantity,
            presentValue: stock.currentPrice * stock.quantity,
            gainLoss: (stock.currentPrice * stock.quantity) - (stock.purchasePrice * stock.quantity),
            gainLossPercentage: ((stock.currentPrice - stock.purchasePrice) / stock.purchasePrice) * 100,
            portfolioWeight: ((stock.currentPrice * stock.quantity) / totalPortfolioValue) * 100
        };

        res.json({
            success: true,
            data: { ...stock, metrics },
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Add new stock to portfolio (POST with stock data)
router.post('/stocks', validatePortfolioData, async (req, res, next) => {
    try {
        // This would typically save to a database
        // For now, we'll return a success response
        res.status(201).json({
            success: true,
            message: 'Stock added to portfolio successfully',
            data: req.body,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Update existing stock in portfolio
router.put('/stocks/:symbol', validatePortfolioData, async (req, res, next) => {
    try {
        const { symbol } = req.params;

        // This would typically update a database
        // For now, we'll return a success response
        res.json({
            success: true,
            message: `Stock ${symbol} updated successfully`,
            data: req.body,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Remove stock from portfolio
router.delete('/stocks/:symbol', async (req, res, next) => {
    try {
        const { symbol } = req.params;

        // This would typically remove from a database
        // For now, we'll return a success response
        res.json({
            success: true,
            message: `Stock ${symbol} removed from portfolio successfully`,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

export { router as portfolioRoutes }; 