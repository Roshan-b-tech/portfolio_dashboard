import express from 'express';
import { getStockPrice, getStockFundamentals } from '../services/stockDataService.js';
import { cache } from '../utils/cache.js';
import { validateSymbol } from '../middleware/validation.js';

const router = express.Router();

// Get current market price for a stock (Yahoo Finance equivalent)
router.get('/price/:symbol', validateSymbol, async (req, res, next) => {
    try {
        const { symbol } = req.params;
        const cacheKey = `stock_price_${symbol.toUpperCase()}`;

        // Check cache first
        const cachedPrice = cache.get(cacheKey);
        if (cachedPrice) {
            return res.json({
                success: true,
                data: cachedPrice,
                cached: true,
                timestamp: new Date().toISOString()
            });
        }

        const price = await getStockPrice(symbol);

        // Cache the result for 30 seconds (Yahoo Finance updates frequently)
        cache.set(cacheKey, price, 30);

        res.json({
            success: true,
            data: price,
            cached: false,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Get stock fundamentals (P/E ratio and earnings - Google Finance equivalent)
router.get('/fundamentals/:symbol', validateSymbol, async (req, res, next) => {
    try {
        const { symbol } = req.params;
        const cacheKey = `stock_fundamentals_${symbol.toUpperCase()}`;

        // Check cache first (fundamentals change less frequently)
        const cachedFundamentals = cache.get(cacheKey);
        if (cachedFundamentals) {
            return res.json({
                success: true,
                data: cachedFundamentals,
                cached: true,
                timestamp: new Date().toISOString()
            });
        }

        const fundamentals = await getStockFundamentals(symbol);

        // Cache the result for 5 minutes (fundamentals don't change as frequently)
        cache.set(cacheKey, fundamentals, 300);

        res.json({
            success: true,
            data: fundamentals,
            cached: false,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Get multiple stock prices in batch (for portfolio updates)
router.post('/batch-prices', async (req, res, next) => {
    try {
        const { symbols } = req.body;

        if (!Array.isArray(symbols) || symbols.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Symbols array is required and must not be empty'
            });
        }

        if (symbols.length > 20) {
            return res.status(400).json({
                success: false,
                error: 'Maximum 20 symbols allowed per batch request'
            });
        }

        const pricePromises = symbols.map(async (symbol) => {
            try {
                const price = await getStockPrice(symbol);
                return { symbol, price, success: true };
            } catch (error) {
                return { symbol, price: null, success: false, error: error.message };
            }
        });

        const results = await Promise.all(pricePromises);

        res.json({
            success: true,
            data: results,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Get multiple stock fundamentals in batch
router.post('/batch-fundamentals', async (req, res, next) => {
    try {
        const { symbols } = req.body;

        if (!Array.isArray(symbols) || symbols.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'Symbols array is required and must not be empty'
            });
        }

        if (symbols.length > 10) {
            return res.status(400).json({
                success: false,
                error: 'Maximum 10 symbols allowed per batch fundamentals request'
            });
        }

        const fundamentalPromises = symbols.map(async (symbol) => {
            try {
                const fundamentals = await getStockFundamentals(symbol);
                return { symbol, fundamentals, success: true };
            } catch (error) {
                return { symbol, fundamentals: null, success: false, error: error.message };
            }
        });

        const results = await Promise.all(fundamentalPromises);

        res.json({
            success: true,
            data: results,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

export { router as stockRoutes }; 