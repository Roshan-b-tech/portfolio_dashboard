/**
 * Global error handling middleware
 * @param {Error} err - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
export function errorHandler(err, req, res, next) {
    // Log error details
    console.error('🚨 Error occurred:', {
        message: err.message,
        stack: err.stack,
        url: req.originalUrl,
        method: req.method,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        timestamp: new Date().toISOString()
    });

    // Default error response
    let statusCode = 500;
    let errorMessage = 'Internal Server Error';
    let errorDetails = null;

    // Handle specific error types
    if (err.name === 'ValidationError') {
        statusCode = 400;
        errorMessage = 'Validation Error';
        errorDetails = err.details || err.message;
    } else if (err.name === 'CastError') {
        statusCode = 400;
        errorMessage = 'Invalid ID format';
    } else if (err.code === 11000) {
        statusCode = 409;
        errorMessage = 'Duplicate entry';
    } else if (err.statusCode) {
        statusCode = err.statusCode;
        errorMessage = err.message;
    } else if (err.message) {
        errorMessage = err.message;
    }

    // Handle network/API errors
    if (err.code === 'ECONNREFUSED') {
        statusCode = 503;
        errorMessage = 'Service temporarily unavailable';
    } else if (err.code === 'ETIMEDOUT') {
        statusCode = 504;
        errorMessage = 'Request timeout';
    } else if (err.code === 'ENOTFOUND') {
        statusCode = 404;
        errorMessage = 'Resource not found';
    }

    // Handle axios errors
    if (err.isAxiosError) {
        if (err.response) {
            statusCode = err.response.status;
            errorMessage = err.response.data?.message || err.message;
            errorDetails = err.response.data;
        } else if (err.request) {
            statusCode = 503;
            errorMessage = 'External service unavailable';
        }
    }

    // Handle cheerio parsing errors
    if (err.name === 'CheerioError') {
        statusCode = 422;
        errorMessage = 'Failed to parse external data';
    }

    // Create error response
    const errorResponse = {
        success: false,
        error: errorMessage,
        timestamp: new Date().toISOString(),
        path: req.originalUrl,
        method: req.method
    };

    // Add error details if available
    if (errorDetails) {
        errorResponse.details = errorDetails;
    }

    // Add request ID if available
    if (req.id) {
        errorResponse.requestId = req.id;
    }

    // Add stack trace in development
    if (process.env.NODE_ENV === 'development') {
        errorResponse.stack = err.stack;
    }

    // Send error response
    res.status(statusCode).json(errorResponse);
}

/**
 * 404 handler for unmatched routes
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export function notFoundHandler(req, res) {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.originalUrl,
        method: req.method,
        timestamp: new Date().toISOString(),
        availableRoutes: [
            'GET /health',
            'GET /api/stocks/price/:symbol',
            'GET /api/stocks/fundamentals/:symbol',
            'POST /api/stocks/batch-prices',
            'POST /api/stocks/batch-fundamentals',
            'GET /api/portfolio/stocks',
            'POST /api/portfolio/update-prices',
            'GET /api/portfolio/summary',
            'GET /api/portfolio/stocks/:symbol',
            'POST /api/portfolio/stocks',
            'PUT /api/portfolio/stocks/:symbol',
            'DELETE /api/portfolio/stocks/:symbol'
        ]
    });
}

/**
 * Async error wrapper for route handlers
 * @param {Function} fn - Async route handler function
 * @returns {Function} Wrapped function with error handling
 */
export function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}

/**
 * Request timeout middleware
 * @param {number} timeout - Timeout in milliseconds
 * @returns {Function} Middleware function
 */
export function timeoutHandler(timeout = 30000) {
    return (req, res, next) => {
        const timer = setTimeout(() => {
            if (!res.headersSent) {
                res.status(408).json({
                    success: false,
                    error: 'Request timeout',
                    message: `Request took longer than ${timeout}ms to complete`,
                    timestamp: new Date().toISOString()
                });
            }
        }, timeout);

        res.on('finish', () => {
            clearTimeout(timer);
        });

        next();
    };
}

/**
 * Rate limit exceeded handler
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
export function rateLimitExceededHandler(req, res) {
    res.status(429).json({
        success: false,
        error: 'Too many requests',
        message: 'Rate limit exceeded. Please try again later.',
        retryAfter: Math.ceil(15 * 60), // 15 minutes in seconds
        timestamp: new Date().toISOString()
    });
} 