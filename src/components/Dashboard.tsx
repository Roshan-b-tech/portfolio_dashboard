import React, { useState } from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { groupBySector } from '../utils/portfolioCalculations';
import { PortfolioOverview } from './PortfolioOverview';
import { PortfolioTable } from './PortfolioTable';
import { SectorSummary } from './SectorSummary';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';
import { ThemeToggle } from './ThemeToggle';
import { RefreshCw, BarChart3, Table, Clock, Menu } from 'lucide-react';

type ViewMode = 'table' | 'sector';

export const Dashboard: React.FC = () => {
  const { stocks, isLoading, error, isUpdating, lastUpdated, refreshData } = usePortfolioData();
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [expandedSectors, setExpandedSectors] = useState<Set<string>>(new Set());

  const sectorSummaries = groupBySector(stocks);

  const toggleSector = (sector: string) => {
    const newExpandedSectors = new Set(expandedSectors);
    if (newExpandedSectors.has(sector)) {
      newExpandedSectors.delete(sector);
    } else {
      newExpandedSectors.add(sector);
    }
    setExpandedSectors(newExpandedSectors);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mb-4" />
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">Loading your portfolio...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <ErrorMessage message={error} onRetry={refreshData} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 sm:py-6 space-y-3 sm:space-y-0">
            {/* Title Section */}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white truncate">
                Portfolio Dashboard
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1 truncate">
                Real-time tracking of your investment portfolio
              </p>
            </div>

            {/* Controls Section */}
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              <ThemeToggle />

              {/* Last Updated - Hidden on very small screens */}
              {lastUpdated && (
                <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span className="hidden md:inline">
                    Last updated: {lastUpdated.toLocaleTimeString()}
                  </span>
                  <span className="md:hidden">
                    {lastUpdated.toLocaleTimeString()}
                  </span>
                </div>
              )}

              {/* Refresh Button */}
              <button
                onClick={refreshData}
                disabled={isUpdating}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <RefreshCw className={`w-4 h-4 ${isUpdating ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">
                  {isUpdating ? 'Updating...' : 'Refresh'}
                </span>
                <span className="sm:hidden">
                  {isUpdating ? '...' : '↻'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-8">
        {/* Portfolio Overview */}
        <PortfolioOverview stocks={stocks} />

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 mb-4 sm:mb-6 overflow-x-auto pb-2 sm:pb-0">
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-colors whitespace-nowrap flex-shrink-0 ${viewMode === 'table'
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-2 border-blue-300 dark:border-blue-600'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
          >
            <Table className="w-4 h-4" />
            <span className="text-sm sm:text-base">Table View</span>
          </button>
          <button
            onClick={() => setViewMode('sector')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-colors whitespace-nowrap flex-shrink-0 ${viewMode === 'sector'
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-2 border-blue-300 dark:border-blue-600'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm sm:text-base">Sector View</span>
          </button>
        </div>

        {/* Content based on view mode */}
        {viewMode === 'table' ? (
          <PortfolioTable stocks={stocks} isUpdating={isUpdating} />
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {sectorSummaries.map((sectorSummary) => (
              <SectorSummary
                key={sectorSummary.sector}
                sectorSummary={sectorSummary}
                isExpanded={expandedSectors.has(sectorSummary.sector)}
                onToggle={() => toggleSector(sectorSummary.sector)}
              />
            ))}
          </div>
        )}

        {/* Auto-update indicator - Mobile optimized */}
        {isUpdating && (
          <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 bg-blue-600 dark:bg-blue-500 text-white px-3 sm:px-4 py-2 rounded-lg shadow-lg flex items-center justify-center sm:justify-start gap-2 z-50">
            <LoadingSpinner size="sm" />
            <span className="text-sm">Updating prices...</span>
          </div>
        )}
      </main>
    </div>
  );
};