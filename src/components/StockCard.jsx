import React from 'react';
import {
  ArrowUpRight,
  ArrowDownRight,
  ExternalLink,
  Star,
  ShoppingBag,
  TrendingDown,
} from 'lucide-react';
import { TIMEFRAMES } from '../data/mockData';
import StockChart from './StockChart';

export default function StockCard({
  stock,
  history,
  timeframe,
  onTimeframeChange,
  loading,
  isWatchlisted,
  onToggleWatchlist,
  onViewDetails,
  onDemoOrder,
}) {
  if (loading && !stock) {
    return (
      <div className="card featured-stock-card">
        <div className="skeleton" style={{ height: 48, width: '55%' }} />
        <div className="skeleton" style={{ height: 56, width: '100%' }} />
        <div className="skeleton" style={{ height: 270, width: '100%' }} />
      </div>
    );
  }

  if (!stock) return null;

  const isPositive = stock.changePercent >= 0;

  return (
    <div className="card featured-stock-card">
      <div className="featured-header">
        <div className="company-identity">
          <div
            className="company-logo"
            style={{ background: stock.logoBg, color: stock.logoColor }}
          >
            {stock.logoText}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontSize: '1.18rem', fontWeight: 700 }}>{stock.name}</h2>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: 6,
                  background: 'rgba(0, 214, 163, 0.12)',
                  color: 'var(--accent-primary)',
                }}
              >
                {stock.symbol}
              </span>
              <span className={`data-source-badge ${stock.isDemo ? 'demo' : 'live'}`}>
                {stock.isDemo ? 'Demo Data' : 'Live Quote'}
              </span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 3 }}>
              {stock.exchange} · {stock.sector}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className={`star-btn ${isWatchlisted ? 'starred' : ''}`}
            onClick={() => onToggleWatchlist(stock.symbol)}
            title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
            aria-label="Toggle watchlist"
          >
            <Star size={19} fill={isWatchlisted ? '#fbbf24' : 'none'} />
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onViewDetails(stock.symbol)}
          >
            <span>Full Analysis</span>
            <ExternalLink size={14} />
          </button>
        </div>
      </div>

      <div className="featured-price-block">
        <span className="featured-price tabular-nums">${stock.price.toFixed(2)}</span>
        <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
          {isPositive ? '+' : ''}
          {stock.changePercent.toFixed(2)}%
        </span>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
          {stock.changeAmount >= 0 ? '+' : ''}
          ${Number(stock.changeAmount || 0).toFixed(2)} today
        </span>
      </div>

      <div className="featured-metrics-row">
        <div>
          <div className="metric-cell-label">Market Cap</div>
          <div className="metric-cell-value tabular-nums">{stock.marketCap}</div>
        </div>
        <div>
          <div className="metric-cell-label">Trading Volume</div>
          <div className="metric-cell-value tabular-nums">{stock.volume}</div>
        </div>
        <div>
          <div className="metric-cell-label">Day Range</div>
          <div className="metric-cell-value tabular-nums">
            ${Number(stock.dayLow).toFixed(2)} – ${Number(stock.dayHigh).toFixed(2)}
          </div>
        </div>
        <div>
          <div className="metric-cell-label">P/E Ratio</div>
          <div className="metric-cell-value tabular-nums">{stock.peRatio}</div>
        </div>
      </div>

      <div className="featured-actions-bar">
        <div className="timeframe-pills" role="tablist" aria-label="Chart timeframes">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              type="button"
              role="tab"
              aria-selected={timeframe === tf}
              className={`timeframe-btn ${timeframe === tf ? 'active' : ''}`}
              onClick={() => onTimeframeChange(tf)}
            >
              {tf}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn btn-buy btn-sm"
            onClick={() => onDemoOrder('BUY', stock)}
            title="Simulated demo order"
          >
            <ShoppingBag size={14} />
            <span>Buy (Demo)</span>
          </button>
          <button
            type="button"
            className="btn btn-sell btn-sm"
            onClick={() => onDemoOrder('SELL', stock)}
            title="Simulated demo order"
          >
            <TrendingDown size={14} />
            <span>Sell (Demo)</span>
          </button>
        </div>
      </div>

      <StockChart
        data={history}
        isPositive={isPositive}
        loading={loading}
        gradientKey={`featured-${stock.symbol}-${timeframe}`}
      />
    </div>
  );
}
