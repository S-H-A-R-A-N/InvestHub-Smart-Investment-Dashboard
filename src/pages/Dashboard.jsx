import React from 'react';
import MarketOverview from '../components/MarketOverview';
import StockCard from '../components/StockCard';
import Watchlist from '../components/Watchlist';
import StockTable from '../components/StockTable';
import MarketNews from '../components/MarketNews';

export default function Dashboard({
  apiConfigured,
  featuredStock,
  featuredHistory,
  featuredTimeframe,
  onFeaturedTimeframeChange,
  featuredLoading,
  trendingStocks,
  trendingLoading,
  trendingSource,
  watchlistSymbols,
  onToggleWatchlist,
  onAddWatchlist,
  onRemoveWatchlist,
  onSelectStock,
  onNavigate,
  onDemoOrder,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <MarketOverview apiConfigured={apiConfigured} />

      <div className="dashboard-main-grid">
        <StockCard
          stock={featuredStock}
          history={featuredHistory}
          timeframe={featuredTimeframe}
          onTimeframeChange={onFeaturedTimeframeChange}
          loading={featuredLoading}
          isWatchlisted={featuredStock ? watchlistSymbols.includes(featuredStock.symbol) : false}
          onToggleWatchlist={onToggleWatchlist}
          onViewDetails={onSelectStock}
          onDemoOrder={onDemoOrder}
        />

        <Watchlist
          compact
          watchlistSymbols={watchlistSymbols}
          stockCatalog={trendingStocks}
          onSelectStock={onSelectStock}
          onAddStock={onAddWatchlist}
          onRemoveStock={onRemoveWatchlist}
          onViewAll={() => onNavigate('watchlist')}
        />
      </div>

      <StockTable
        stocks={trendingStocks}
        loading={trendingLoading}
        watchlist={watchlistSymbols}
        onToggleWatchlist={onToggleWatchlist}
        onViewStock={onSelectStock}
        dataSource={trendingSource}
      />

      <MarketNews limit={3} onViewAll={() => onNavigate('news')} />
    </div>
  );
}
