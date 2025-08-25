import React from 'react';
import { StockWithMetrics } from '../types/portfolio';
import { formatCurrency, formatPercentage } from '../utils/portfolioCalculations';
import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react';

interface PortfolioOverviewProps {
  stocks: StockWithMetrics[];
}

export const PortfolioOverview: React.FC<PortfolioOverviewProps> = ({ stocks }) => {
  const totalInvestment = stocks.reduce((sum, stock) => sum + stock.metrics.investment, 0);
  const totalPresentValue = stocks.reduce((sum, stock) => sum + stock.metrics.presentValue, 0);
  const totalGainLoss = totalPresentValue - totalInvestment;
  const totalGainLossPercentage = totalInvestment > 0 ? (totalGainLoss / totalInvestment) * 100 : 0;

  const isGain = totalGainLoss >= 0;
  const gainLossColor = isGain ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  const gainLossBgColor = isGain ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20';

  const stats = [
    {
      title: 'Total Investment',
      value: formatCurrency(totalInvestment),
      icon: DollarSign,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
    },
    {
      title: 'Current Value',
      value: formatCurrency(totalPresentValue),
      icon: PieChart,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20',
    },
    {
      title: 'Total Gain/Loss',
      value: formatCurrency(Math.abs(totalGainLoss)),
      subtitle: formatPercentage(totalGainLossPercentage),
      icon: isGain ? TrendingUp : TrendingDown,
      color: gainLossColor,
      bgColor: gainLossBgColor,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6 hover:shadow-md transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1 truncate">
                {stat.title}
              </p>
              <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white truncate">
                {stat.value}
              </p>
              {stat.subtitle && (
                <p className={`text-xs sm:text-sm font-semibold ${stat.color} mt-1 truncate`}>
                  {stat.subtitle}
                </p>
              )}
            </div>
            <div className={`p-2 sm:p-3 rounded-full ${stat.bgColor} flex-shrink-0 ml-3`}>
              <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};