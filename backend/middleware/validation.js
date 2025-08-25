/**
 * Validate stock symbol parameter
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
export function validateSymbol(req, res, next) {
    const { symbol } = req.params;

    if (!symbol) {
        return res.status(400).json({
            success: false,
            error: 'Stock symbol is required'
        });
    }

    // Validate symbol format (alphanumeric, 1-10 characters)
    const symbolRegex = /^[A-Z0-9]{1,10}$/;
    if (!symbolRegex.test(symbol.toUpperCase())) {
        return res.status(400).json({
            success: false,
            error: 'Invalid stock symbol format. Must be 1-10 alphanumeric characters.'
        });
    }

    // Convert to uppercase for consistency
    req.params.symbol = symbol.toUpperCase();
    next();
}

/**
 * Validate portfolio data
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
export function validatePortfolioData(req, res, next) {
    const { symbol, name, sector, exchange, purchasePrice, quantity } = req.body;

    // Check required fields
    if (!symbol || !name || !sector || !exchange || !purchasePrice || !quantity) {
        return res.status(400).json({
            success: false,
            error: 'All fields are required: symbol, name, sector, exchange, purchasePrice, quantity'
        });
    }

    // Validate symbol format
    const symbolRegex = /^[A-Z0-9]{1,10}$/;
    if (!symbolRegex.test(symbol.toUpperCase())) {
        return res.status(400).json({
            success: false,
            error: 'Invalid stock symbol format. Must be 1-10 alphanumeric characters.'
        });
    }

    // Validate name length
    if (name.length < 2 || name.length > 100) {
        return res.status(400).json({
            success: false,
            error: 'Stock name must be between 2 and 100 characters'
        });
    }

    // Validate sector
    const validSectors = [
        'Energy', 'Technology', 'Financials', 'Healthcare', 'Consumer Discretionary',
        'Consumer Staples', 'Industrials', 'Materials', 'Real Estate', 'Utilities',
        'Telecommunications', 'Infrastructure', 'Automotive', 'Pharmaceuticals'
    ];

    if (!validSectors.includes(sector)) {
        return res.status(400).json({
            success: false,
            error: `Invalid sector. Must be one of: ${validSectors.join(', ')}`
        });
    }

    // Validate exchange
    const validExchanges = ['NSE', 'BSE'];
    if (!validExchanges.includes(exchange.toUpperCase())) {
        return res.status(400).json({
            success: false,
            error: 'Invalid exchange. Must be NSE or BSE'
        });
    }

    // Validate purchase price
    const price = parseFloat(purchasePrice);
    if (isNaN(price) || price <= 0) {
        return res.status(400).json({
            success: false,
            error: 'Purchase price must be a positive number'
        });
    }

    // Validate quantity
    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0 || !Number.isInteger(qty)) {
        return res.status(400).json({
            success: false,
            error: 'Quantity must be a positive integer'
        });
    }

    // Sanitize and normalize data
    req.body = {
        symbol: symbol.toUpperCase(),
        name: name.trim(),
        sector,
        exchange: exchange.toUpperCase(),
        purchasePrice: price,
        quantity: qty
    };

    next();
}

/**
 * Validate batch request data
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
export function validateBatchRequest(req, res, next) {
    const { symbols } = req.body;

    if (!Array.isArray(symbols)) {
        return res.status(400).json({
            success: false,
            error: 'Symbols must be an array'
        });
    }

    if (symbols.length === 0) {
        return res.status(400).json({
            success: false,
            error: 'Symbols array cannot be empty'
        });
    }

    if (symbols.length > 20) {
        return res.status(400).json({
            success: false,
            error: 'Maximum 20 symbols allowed per batch request'
        });
    }

    // Validate each symbol
    const symbolRegex = /^[A-Z0-9]{1,10}$/;
    for (let i = 0; i < symbols.length; i++) {
        const symbol = symbols[i];
        if (typeof symbol !== 'string' || !symbolRegex.test(symbol.toUpperCase())) {
            return res.status(400).json({
                success: false,
                error: `Invalid symbol at index ${i}: ${symbol}. Must be 1-10 alphanumeric characters.`
            });
        }
    }

    // Normalize symbols to uppercase
    req.body.symbols = symbols.map(s => s.toUpperCase());
    next();
}

/**
 * Validate pagination parameters
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
export function validatePagination(req, res, next) {
    const { page = 1, limit = 20 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    if (isNaN(pageNum) || pageNum < 1) {
        return res.status(400).json({
            success: false,
            error: 'Page must be a positive integer'
        });
    }

    if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
        return res.status(400).json({
            success: false,
            error: 'Limit must be between 1 and 100'
        });
    }

    req.query.page = pageNum;
    req.query.limit = limitNum;
    next();
}

/**
 * Validate search query
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
export function validateSearchQuery(req, res, next) {
    const { q: query } = req.query;

    if (!query || typeof query !== 'string') {
        return res.status(400).json({
            success: false,
            error: 'Search query is required and must be a string'
        });
    }

    if (query.trim().length < 2) {
        return res.status(400).json({
            success: false,
            error: 'Search query must be at least 2 characters long'
        });
    }

    if (query.length > 50) {
        return res.status(400).json({
            success: false,
            error: 'Search query cannot exceed 50 characters'
        });
    }

    // Sanitize query
    req.query.q = query.trim();
    next();
} 