import NodeCache from 'node-cache';

// Create cache instance with default TTL of 5 minutes
const cache = new NodeCache({
    stdTTL: 300, // 5 minutes default TTL
    checkperiod: 600, // Check for expired keys every 10 minutes
    useClones: false, // Don't clone objects for better performance
    deleteOnExpire: true, // Automatically delete expired keys
});

// Cache statistics
let cacheStats = {
    hits: 0,
    misses: 0,
    keys: 0,
    ksize: 0,
    vsize: 0,
};

// Update cache statistics
function updateStats() {
    const stats = cache.getStats();
    cacheStats = {
        hits: stats.hits,
        misses: stats.misses,
        keys: stats.keys,
        ksize: stats.ksize,
        vsize: stats.vsize,
    };
}

// Get cache statistics
export function getCacheStats() {
    updateStats();
    return cacheStats;
}

// Clear all cache
export function clearCache() {
    cache.flushAll();
    console.log('🗑️ Cache cleared');
}

// Get cache keys
export function getCacheKeys() {
    return cache.keys();
}

// Export the cache instance
export { cache };

// Log cache statistics periodically
setInterval(() => {
    updateStats();
    if (cacheStats.keys > 0) {
        console.log(`📊 Cache Stats: ${cacheStats.keys} keys, ${cacheStats.hits} hits, ${cacheStats.misses} misses`);
    }
}, 60000); // Log every minute 