import React from 'react';
import { StockWithMetrics } from '../types/portfolio';
import { formatCurrency, formatPercentage } from '../utils/portfolioCalculations';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StockRowProps {
  stock: StockWithMetrics;
  isUpdating?: boolean;
}

export const StockRow: React.FC<StockRowProps> = ({ stock, isUpdating = false }) => {
  const isGain = stock.metrics.gainLoss >= 0;
  const gainLossColor = isGain ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  const gainLossBgColor = isGain ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20';

  return (
    <tr className={`hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 ${isUpdating ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}>
      {/* Stock Name & Symbol */}
      <td className="px-3 sm:px-6 py-3 sm:py-4">
        <div>
          <div className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{stock.symbol}</div>
          <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 truncate max-w-[120px] sm:max-w-xs">{stock.name}</div>
        </div>
      </td>

      {/* Purchase Price */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right font-mono text-xs sm:text-sm text-gray-900 dark:text-gray-100">
        {formatCurrency(stock.purchasePrice)}
      </td>

      {/* Quantity */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right font-mono text-xs sm:text-sm text-gray-900 dark:text-gray-100">
        {stock.quantity.toLocaleString()}
      </td>

      {/* Investment */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right font-mono text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
        {formatCurrency(stock.metrics.investment)}
      </td>

      {/* Portfolio Weight */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right">
        <div className="flex items-center justify-end gap-2">
          <div className="w-12 sm:w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
            <div
              className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(stock.metrics.portfolioWeight, 100)}%` }}
            />
          </div>
          <span className="text-xs sm:text-sm font-mono text-gray-900 dark:text-gray-100">{stock.metrics.portfolioWeight.toFixed(1)}%</span>
        </div>
      </td>

      {/* Exchange */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center">
        <span className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
          {stock.exchange}
        </span>
      </td>

      {/* Current Market Price */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right font-mono text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
        <div className={`${isUpdating ? 'animate-pulse' : ''}`}>
          {formatCurrency(stock.currentPrice)}
        </div>
      </td>

      {/* Present Value */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right font-mono text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
        {formatCurrency(stock.metrics.presentValue)}
      </td>

      {/* Gain/Loss */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right">
        <div className={`inline-flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full ${gainLossBgColor}`}>
          {isGain ? (
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 dark:text-green-400" />
          ) : (
            <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 text-red-600 dark:text-red-400" />
          )}
          <div className={`font-mono text-xs sm:text-sm font-semibold ${gainLossColor}`}>
            <div>{formatCurrency(Math.abs(stock.metrics.gainLoss))}</div>
            <div className="text-xs">{formatPercentage(stock.metrics.gainLossPercentage)}</div>
          </div>
        </div>
      </td>

      {/* P/E Ratio */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right font-mono text-xs sm:text-sm text-gray-900 dark:text-gray-100">
        {stock.peRatio.toFixed(1)}
      </td>

      {/* Latest Earnings */}
      <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-600 dark:text-gray-300 max-w-[100px] sm:max-w-xs">
        <div className="truncate">{stock.latestEarnings}</div>
      </td>
    </tr>
  );
};