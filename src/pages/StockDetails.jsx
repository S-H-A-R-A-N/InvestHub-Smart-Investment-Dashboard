import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownRight,
  Globe,
  Star,
  Building2,
  BarChart3,
  TrendingUp,
  Layers,
  ShoppingBag,
  TrendingDown,
  AlertTriangle,
} from 'lucide-react';
import { SAMPLE_STOCKS, TIMEFRAMES } from '../data/mockData';
import { getHistoricalPrices, getStockBundle } from '../services/stockApi';
import StockChart from '../components/StockChart';

export default function StockDetails({
  symbol,
  onBack,
  onSelectStock,
  watchlist,
  onToggleWatchlist,
  onDemoOrder,
}) {
  const [timeframe, setTimeframe] = useState('1M');
  const [stock, setStock] = useState(null);
  const [history, setHistory] = useState([]);
  const [source, setSource] = useState('demo');
  const [rateLimited, setRateLimited] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);

    getStockBundle(symbol, timeframe)
      .then((res) => {
        if (!cancelled) {
          setStock(res.stock);
          setHistory(res.history);
          setSource(res.source);
          setRateLimited(res.rateLimited);
          setErrorMsg(res.error);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMsg(err.message || 'Unable to load stock data.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [symbol]);

  const handleTimeframeChange = async (nextTf) => {
    setTimeframe(nextTf);
    if (!stock) return;
    setChartLoading(true);
    const histRes = await getHistoricalPrices(stock.symbol, nextTf, stock);
    setHistory(histRes.series);
    setChartLoading(false);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="skeleton" style={{ height: 38, width: 150 }} />
        <div className="card" style={{ padding: 24 }}>
          <div className="skeleton" style={{ height: 58, width: '60%', marginBottom: 18 }} />
          <div className="skeleton" style={{ height: 360, width: '100%' }} />
        </div>
      </div>
    );
  }

  if (!stock) {
    return (
      <div className="card" style={{ padding: 36, textAlign: 'center' }}>
        <AlertTriangle size={34} color="var(--negative)" style={{ marginBottom: 10 }} />
        <h3>Stock Information Unavailable</h3>
        <p style={{ color: 'var(--text-secondary)' }}>
          {errorMsg || `Could not locate market details for ${symbol}.`}
        </p>
        <button type="button" className="btn btn-primary" onClick={onBack}>
          Return to Dashboard
        </button>
      </div>
    );
  }

  const isPositive = stock.changePercent >= 0;
  const starred = watchlist.includes(stock.symbol);

  const dayRangeSpan = Math.max(stock.dayHigh - stock.dayLow, 0.01);
  const dayPosPct = Math.min(
    100,
    Math.max(0, ((stock.price - stock.dayLow) / dayRangeSpan) * 100)
  );

  const week52Span = Math.max(stock.week52High - stock.week52Low, 0.01);
  const week52PosPct = Math.min(
    100,
    Math.max(0, ((stock.price - stock.week52Low) / week52Span) * 100)
  );

  const firstPrice = history[0]?.price ?? stock.price;
  const periodChangePct = firstPrice ? ((stock.price - firstPrice) / firstPrice) * 100 : 0;

  const relatedStocks = (stock.related || ['AAPL', 'MSFT', 'NVDA', 'GOOGL'])
    .filter((rel) => rel !== stock.symbol)
    .map((rel) => SAMPLE_STOCKS[rel])
    .filter(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
          <ArrowLeft size={15} />
          <span>Back to Overview</span>
        </button>

        <span className={`data-source-badge ${source === 'live' ? 'live' : 'demo'}`}>
          {source === 'live' ? 'Live Alpha Vantage Data' : 'Demo Data Snapshot'}
        </span>
      </div>

      {rateLimited && (
        <div className="alert-banner">
          <span>
            Alpha Vantage rate limit reached — displaying cached/demo market figures for{' '}
            {stock.symbol}.
          </span>
        </div>
      )}

      {/* Header & Main Chart */}
      <div className="card" style={{ padding: 24 }}>
        <div className="featured-header" style={{ marginBottom: 18 }}>
          <div className="company-identity">
            <div
              className="company-logo lg"
              style={{ background: stock.logoBg, color: stock.logoColor }}
            >
              {stock.logoText}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800 }}>{stock.name}</h2>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 7,
                    background: 'rgba(0, 214, 163, 0.14)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {stock.symbol}
                </span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                {stock.exchange} · {stock.sector} · {stock.industry}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onToggleWatchlist(stock.symbol)}
            >
              <Star
                size={15}
                color={starred ? '#fbbf24' : 'currentColor'}
                fill={starred ? '#fbbf24' : 'none'}
              />
              <span>{starred ? 'In Watchlist' : 'Add to Watchlist'}</span>
            </button>
            <button
              type="button"
              className="btn btn-buy btn-sm"
              onClick={() => onDemoOrder('BUY', stock)}
            >
              <ShoppingBag size={14} />
              <span>Buy (Demo)</span>
            </button>
            <button
              type="button"
              className="btn btn-sell btn-sm"
              onClick={() => onDemoOrder('SELL', stock)}
            >
              <TrendingDown size={14} />
              <span>Sell (Demo)</span>
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
            marginBottom: 18,
          }}
        >
          <div className="featured-price-block">
            <span className="featured-price tabular-nums">${Number(stock.price).toFixed(2)}</span>
            <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
              {isPositive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
              {isPositive ? '+' : ''}
              {Number(stock.changePercent).toFixed(2)}%
            </span>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Prev Close: ${Number(stock.previousClose).toFixed(2)}
            </span>
          </div>

          <div className="timeframe-pills" role="tablist" aria-label="Historical chart timeframes">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                type="button"
                role="tab"
                aria-selected={timeframe === tf}
                className={`timeframe-btn ${timeframe === tf ? 'active' : ''}`}
                onClick={() => handleTimeframeChange(tf)}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <StockChart
          data={history}
          isPositive={isPositive}
          loading={chartLoading}
          tall
          gradientKey={`details-${stock.symbol}-${timeframe}`}
        />
      </div>

      {/* Separate Sections: Company Overview, Financial Statistics, Price Performance, Related Stocks */}
      <div className="details-grid">
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* 1. Company Overview */}
          <section className="card" style={{ padding: 22 }} aria-label="Company Overview">
            <h3 className="section-title" style={{ marginBottom: 14 }}>
              <Building2 size={18} color="var(--accent-primary)" />
              Company Overview
            </h3>
            <p
              style={{
                margin: '0 0 18px',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
                fontSize: '0.9rem',
              }}
            >
              {stock.description}
            </p>
            <div className="stats-grid-2col">
              <div className="stat-tile">
                <div className="metric-cell-label">Company Name</div>
                <div className="metric-cell-value">{stock.name}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Stock Symbol</div>
                <div className="metric-cell-value">{stock.symbol}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Industry</div>
                <div className="metric-cell-value">{stock.industry}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Sector</div>
                <div className="metric-cell-value">{stock.sector}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Exchange</div>
                <div className="metric-cell-value">{stock.exchange}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Official Website</div>
                <a
                  href={stock.website}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    color: 'var(--accent-primary)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  <Globe size={14} />
                  <span>{stock.website.replace(/^https?:\/\//, '')}</span>
                </a>
              </div>
            </div>
          </section>

          {/* 2. Financial Statistics */}
          <section className="card" style={{ padding: 22 }} aria-label="Financial Statistics">
            <h3 className="section-title" style={{ marginBottom: 14 }}>
              <BarChart3 size={18} color="var(--accent-primary)" />
              Financial Statistics
            </h3>
            <div className="stats-grid-2col">
              <div className="stat-tile">
                <div className="metric-cell-label">Current Price</div>
                <div className="metric-cell-value tabular-nums">${Number(stock.price).toFixed(2)}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Previous Close</div>
                <div className="metric-cell-value tabular-nums">
                  ${Number(stock.previousClose).toFixed(2)}
                </div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Open Price</div>
                <div className="metric-cell-value tabular-nums">${Number(stock.open).toFixed(2)}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Day High / Day Low</div>
                <div className="metric-cell-value tabular-nums">
                  ${Number(stock.dayHigh).toFixed(2)} / ${Number(stock.dayLow).toFixed(2)}
                </div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">52-Week High</div>
                <div className="metric-cell-value tabular-nums">
                  ${Number(stock.week52High).toFixed(2)}
                </div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">52-Week Low</div>
                <div className="metric-cell-value tabular-nums">
                  ${Number(stock.week52Low).toFixed(2)}
                </div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Market Capitalization</div>
                <div className="metric-cell-value tabular-nums">{stock.marketCap}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">P/E Ratio</div>
                <div className="metric-cell-value tabular-nums">{stock.peRatio}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">Trading Volume</div>
                <div className="metric-cell-value tabular-nums">{stock.volume}</div>
              </div>
              <div className="stat-tile">
                <div className="metric-cell-label">EPS / Beta</div>
                <div className="metric-cell-value tabular-nums">
                  {stock.eps || '—'} · {stock.beta || '—'}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* 3. Price Performance */}
          <section className="card" style={{ padding: 22 }} aria-label="Price Performance">
            <h3 className="section-title" style={{ marginBottom: 16 }}>
              <TrendingUp size={18} color="var(--accent-primary)" />
              Price Performance
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    marginBottom: 6,
                  }}
                >
                  <span>Day Low: ${Number(stock.dayLow).toFixed(2)}</span>
                  <span>Day High: ${Number(stock.dayHigh).toFixed(2)}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${dayPosPct}%` }} />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    marginBottom: 6,
                  }}
                >
                  <span>52W Low: ${Number(stock.week52Low).toFixed(2)}</span>
                  <span>52W High: ${Number(stock.week52High).toFixed(2)}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${week52PosPct}%` }} />
                </div>
              </div>

              <div className="stat-tile">
                <div className="metric-cell-label">{timeframe} Period Return</div>
                <div
                  className="tabular-nums"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: periodChangePct >= 0 ? 'var(--positive)' : 'var(--negative)',
                  }}
                >
                  {periodChangePct >= 0 ? '+' : ''}
                  {periodChangePct.toFixed(2)}%
                </div>
              </div>
            </div>
          </section>

          {/* 4. Related Stocks */}
          <section className="card" style={{ padding: 22 }} aria-label="Related Stocks">
            <h3 className="section-title" style={{ marginBottom: 14 }}>
              <Layers size={18} color="var(--accent-primary)" />
              Related Stocks
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {relatedStocks.map((rel) => {
                const relPos = rel.changePercent >= 0;
                return (
                  <div
                    key={rel.symbol}
                    className="watchlist-item-row"
                    onClick={() => onSelectStock(rel.symbol)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        className="company-logo sm"
                        style={{ background: rel.logoBg, color: rel.logoColor }}
                      >
                        {rel.logoText}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{rel.symbol}</div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                          {rel.shortName}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="tabular-nums" style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                        ${rel.price.toFixed(2)}
                      </div>
                      <div
                        className={`change-badge ${relPos ? 'positive' : 'negative'}`}
                        style={{ padding: '2px 7px', fontSize: '0.72rem', marginTop: 2 }}
                      >
                        {relPos ? '+' : ''}
                        {rel.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
