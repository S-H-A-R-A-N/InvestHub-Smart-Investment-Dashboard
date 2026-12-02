import React, { useMemo, useState } from 'react';
import {
  ArrowDownUp,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Search,
  Star,
} from 'lucide-react';

export default function StockTable({
  stocks,
  loading,
  watchlist,
  onToggleWatchlist,
  onViewStock,
  title = 'Top Trending Stocks',
  subtitle = 'Live market movers & institutional favorites',
  dataSource = 'demo',
}) {
  const [filterText, setFilterText] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'price' | 'change'
  const [sortDir, setSortDir] = useState('desc');

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
  };

  const processedStocks = useMemo(() => {
    const query = filterText.trim().toLowerCase();
    const filtered = stocks.filter(
      (s) =>
        !query ||
        s.symbol.toLowerCase().includes(query) ||
        s.name.toLowerCase().includes(query) ||
        s.shortName.toLowerCase().includes(query)
    );

    if (sortBy === 'default') return filtered;

    return [...filtered].sort((a, b) => {
      const valA = sortBy === 'price' ? a.price : a.changePercent;
      const valB = sortBy === 'price' ? b.price : b.changePercent;
      return sortDir === 'asc' ? valA - valB : valB - valA;
    });
  }, [stocks, filterText, sortBy, sortDir]);

  return (
    <section className="card table-card" aria-label={title}>
      <div className="table-toolbar">
        <div>
          <h2 className="section-title">
            {title}
            <span className={`data-source-badge ${dataSource === 'live' ? 'live' : 'demo'}`}>
              {dataSource === 'live' ? 'Live API' : 'Demo Data'}
            </span>
          </h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="table-search">
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            type="text"
            placeholder="Filter by company or symbol..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            aria-label="Filter trending stocks"
          />
        </div>
      </div>

      <div className="table-responsive">
        <table className="stock-table">
          <thead>
            <tr>
              <th style={{ width: 42 }}>Watch</th>
              <th>Company</th>
              <th>Symbol</th>
              <th>
                <button
                  type="button"
                  className={`sort-header-btn ${sortBy === 'price' ? 'active' : ''}`}
                  onClick={() => handleSort('price')}
                >
                  <span>Price</span>
                  <ArrowDownUp size={13} />
                </button>
              </th>
              <th>
                <button
                  type="button"
                  className={`sort-header-btn ${sortBy === 'change' ? 'active' : ''}`}
                  onClick={() => handleSort('change')}
                >
                  <span>Change</span>
                  <ArrowDownUp size={13} />
                </button>
              </th>
              <th>Market Cap</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 6 }).map((_, idx) => (
                <tr key={`skel-${idx}`}>
                  <td colSpan={7}>
                    <div className="skeleton" style={{ height: 28, width: '100%' }} />
                  </td>
                </tr>
              ))
            ) : processedStocks.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  style={{ textAlign: 'center', padding: '28px 12px', color: 'var(--text-secondary)' }}
                >
                  No stocks match &ldquo;{filterText}&rdquo;.
                </td>
              </tr>
            ) : (
              processedStocks.map((stock) => {
                const isPositive = stock.changePercent >= 0;
                const starred = watchlist.includes(stock.symbol);

                return (
                  <tr key={stock.symbol}>
                    <td>
                      <button
                        type="button"
                        className={`star-btn ${starred ? 'starred' : ''}`}
                        onClick={() => onToggleWatchlist(stock.symbol)}
                        title={starred ? 'Remove from Watchlist' : 'Add to Watchlist'}
                        aria-label={`Toggle ${stock.symbol} in watchlist`}
                      >
                        <Star size={16} fill={starred ? '#fbbf24' : 'none'} />
                      </button>
                    </td>
                    <td>
                      <div
                        style={{ display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer' }}
                        onClick={() => onViewStock(stock.symbol)}
                      >
                        <div
                          className="company-logo sm"
                          style={{ background: stock.logoBg, color: stock.logoColor }}
                        >
                          {stock.logoText}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                            {stock.shortName}
                          </div>
                          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                            {stock.sector}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        style={{
                          fontWeight: 700,
                          color: 'var(--accent-primary)',
                          letterSpacing: '0.02em',
                        }}
                      >
                        {stock.symbol}
                      </span>
                    </td>
                    <td className="tabular-nums" style={{ fontWeight: 600 }}>
                      ${stock.price.toFixed(2)}
                    </td>
                    <td>
                      <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
                        {isPositive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                        {isPositive ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%
                      </span>
                    </td>
                    <td className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                      {stock.marketCap}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onViewStock(stock.symbol)}
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
