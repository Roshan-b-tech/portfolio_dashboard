import React from 'react';
import { SectorSummary as SectorSummaryType } from '../types/portfolio';
import { formatCurrency, formatPercentage } from '../utils/portfolioCalculations';
import { TrendingUp, TrendingDown, ChevronDown, ChevronUp } from 'lucide-react';

interface SectorSummaryProps {
  sectorSummary: SectorSummaryType;
  isExpanded: boolean;
  onToggle: () => void;
}

export const SectorSummary: React.FC<SectorSummaryProps> = ({
  sectorSummary,
  isExpanded,
  onToggle,
}) => {
  const isGain = sectorSummary.totalGainLoss >= 0;
  const gainLossColor = isGain ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  const gainLossBgColor = isGain ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors duration-300">
      <div
        className="px-4 sm:px-6 py-3 sm:py-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
        onClick={onToggle}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
          {/* Sector Info */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-gray-500" />
              ) : (
                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-gray-500" />
              )}
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{sectorSummary.sector}</h3>
            </div>
            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {sectorSummary.stockCount} stock{sectorSummary.stockCount !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Financial Summary */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
            {/* Investment */}
            <div className="text-left sm:text-right">
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Investment</div>
              <div className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{formatCurrency(sectorSummary.totalInvestment)}</div>
            </div>

            {/* Present Value */}
            <div className="text-left sm:text-right">
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Present Value</div>
              <div className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">{formatCurrency(sectorSummary.totalPresentValue)}</div>
            </div>

            {/* Gain/Loss */}
            <div className={`inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-2 rounded-lg ${gainLossBgColor}`}>
              {isGain ? (
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 dark:text-green-400" />
              ) : (
                <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 text-red-600 dark:text-red-400" />
              )}
              <div className={`font-semibold ${gainLossColor}`}>
                <div className="text-xs sm:text-sm">{formatCurrency(Math.abs(sectorSummary.totalGainLoss))}</div>
                <div className="text-xs">{formatPercentage(sectorSummary.gainLossPercentage)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 dark:bg-gray-900">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {sectorSummary.stocks.map(stock => (
                <div
                  key={stock.id}
                  className="bg-white dark:bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-100 dark:border-gray-600"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-xs sm:text-sm text-gray-900 dark:text-white truncate">{stock.symbol}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-24">{stock.name}</div>
                    </div>
                    <div className="text-right ml-2">
                      <div className="font-mono text-xs sm:text-sm text-gray-900 dark:text-white">{formatCurrency(stock.currentPrice)}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{stock.quantity} shares</div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 ${stock.metrics.gainLoss >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {stock.metrics.gainLoss >= 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span className="text-xs font-semibold">
                      {formatPercentage(stock.metrics.gainLossPercentage)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};