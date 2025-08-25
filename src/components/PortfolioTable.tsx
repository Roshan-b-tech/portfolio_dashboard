import React, { useState, useMemo } from 'react';
import { StockWithMetrics } from '../types/portfolio';
import { StockRow } from './StockRow';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

interface PortfolioTableProps {
  stocks: StockWithMetrics[];
  isUpdating?: boolean;
}

type SortField = keyof StockWithMetrics | 'metrics.investment' | 'metrics.presentValue' | 'metrics.gainLoss' | 'metrics.portfolioWeight';
type SortDirection = 'asc' | 'desc';

export const PortfolioTable: React.FC<PortfolioTableProps> = ({ stocks, isUpdating = false }) => {
  const [sortField, setSortField] = useState<SortField>('metrics.presentValue');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const sortedStocks = useMemo(() => {
    return [...stocks].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      if (sortField.startsWith('metrics.')) {
        const metricField = sortField.split('.')[1] as keyof StockWithMetrics['metrics'];
        aValue = a.metrics[metricField];
        bValue = b.metrics[metricField];
      } else {
        aValue = a[sortField as keyof StockWithMetrics];
        bValue = b[sortField as keyof StockWithMetrics];
      }

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [stocks, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const SortIcon: React.FC<{ field: SortField }> = ({ field }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400 dark:text-gray-500" />;
    }
    return sortDirection === 'asc' ?
      <ArrowUp className="w-4 h-4 text-blue-500 dark:text-blue-400" /> :
      <ArrowDown className="w-4 h-4 text-blue-500 dark:text-blue-400" />;
  };

  const HeaderButton: React.FC<{ field: SortField; children: React.ReactNode; className?: string }> = ({
    field,
    children,
    className = ''
  }) => (
    <button
      onClick={() => handleSort(field)}
      className={`flex items-center gap-1 font-semibold text-gray-800 dark:text-gray-100 hover:text-gray-900 dark:hover:text-white transition-colors text-xs sm:text-sm ${className}`}
    >
      {children}
      <SortIcon field={field} />
    </button>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors duration-300">
      {/* Mobile: Show table info */}
      <div className="sm:hidden px-4 py-3 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-600 dark:text-gray-400">
          Scroll horizontally to see all columns • {stocks.length} stocks
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left">
                <HeaderButton field="symbol">Stock</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                <HeaderButton field="purchasePrice" className="justify-end">Purchase Price</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                <HeaderButton field="quantity" className="justify-end">Qty</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                <HeaderButton field="metrics.investment" className="justify-end">Investment</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                <HeaderButton field="metrics.portfolioWeight" className="justify-end">Portfolio %</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-center">
                <HeaderButton field="exchange" className="justify-center">Exchange</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                <HeaderButton field="currentPrice" className="justify-end">CMP</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                <HeaderButton field="metrics.presentValue" className="justify-end">Present Value</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                <HeaderButton field="metrics.gainLoss" className="justify-end">Gain/Loss</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                <HeaderButton field="peRatio" className="justify-end">P/E Ratio</HeaderButton>
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left">
                <span className="font-semibold text-gray-800 dark:text-gray-100 text-xs sm:text-sm">Latest Earnings</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {sortedStocks.map(stock => (
              <StockRow
                key={stock.id}
                stock={stock}
                isUpdating={isUpdating}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: Show scroll hint */}
      <div className="sm:hidden px-4 py-2 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          ← Scroll to see more columns →
        </p>
      </div>
    </div>
  );
};