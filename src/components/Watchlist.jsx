import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Plus, Star, Trash2, Eye } from 'lucide-react';
import { SAMPLE_STOCKS } from '../data/mockData';

export default function Watchlist({
  watchlistSymbols,
  stockCatalog,
  onSelectStock,
  onAddStock,
  onRemoveStock,
  compact = false,
  onViewAll,
}) {
  const [selectedToAdd, setSelectedToAdd] = useState('');

  const availableToAdd = Object.values(SAMPLE_STOCKS).filter(
    (s) => !watchlistSymbols.includes(s.symbol)
  );

  const items = watchlistSymbols.map((sym) => {
    const fromCatalog = stockCatalog.find((s) => s.symbol === sym);
    return (
      fromCatalog ||
      SAMPLE_STOCKS[sym] || {
        symbol: sym,
        name: sym,
        shortName: sym,
        price: 0,
        changePercent: 0,
        marketCap: '—',
        logoText: sym.slice(0, 2),
        logoBg: 'linear-gradient(135deg, #00d6a3, #0284c7)',
        logoColor: '#F8FAFC',
      }
    );
  });

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!selectedToAdd) return;
    onAddStock(selectedToAdd);
    setSelectedToAdd('');
  };

  if (compact) {
    return (
      <div className="card watchlist-panel">
        <div className="section-header" style={{ marginBottom: 4 }}>
          <div>
            <h2 className="section-title">
              <Star size={17} color="#fbbf24" fill="#fbbf24" />
              My Watchlist
            </h2>
            <p className="section-subtitle">Saved to local browser storage</p>
          </div>
          {onViewAll && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onViewAll}>
              Manage
            </button>
          )}
        </div>

        {availableToAdd.length > 0 && (
          <form onSubmit={handleQuickAdd} style={{ display: 'flex', gap: 8 }}>
            <select
              value={selectedToAdd}
              onChange={(e) => setSelectedToAdd(e.target.value)}
              aria-label="Add stock to watchlist"
              style={{
                flex: 1,
                height: 36,
                borderRadius: 9,
                border: '1px solid var(--border-subtle)',
                background: 'rgba(11, 17, 32, 0.7)',
                color: 'var(--text-main)',
                padding: '0 10px',
                fontSize: '0.82rem',
              }}
            >
              <option value="">+ Add ticker to watchlist...</option>
              {availableToAdd.map((s) => (
                <option key={s.symbol} value={s.symbol}>
                  {s.symbol} — {s.shortName}
                </option>
              ))}
            </select>
            <button type="submit" className="btn btn-primary btn-sm" disabled={!selectedToAdd}>
              <Plus size={14} />
              Add
            </button>
          </form>
        )}

        {items.length === 0 ? (
          <div
            style={{
              padding: '28px 14px',
              textAlign: 'center',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
              border: '1px dashed var(--border-subtle)',
              borderRadius: 12,
            }}
          >
            Your watchlist is empty. Star any stock or select one above to track it here.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {items.map((stock) => {
              const isPositive = stock.changePercent >= 0;
              return (
                <div
                  key={stock.symbol}
                  className="watchlist-item-row"
                  onClick={() => onSelectStock(stock.symbol)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <div
                      className="company-logo sm"
                      style={{ background: stock.logoBg, color: stock.logoColor }}
                    >
                      {stock.logoText}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.87rem' }}>{stock.symbol}</div>
                      <div
                        style={{
                          fontSize: '0.74rem',
                          color: 'var(--text-secondary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {stock.shortName}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ textAlign: 'right' }}>
                      <div className="tabular-nums" style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                        ${Number(stock.price).toFixed(2)}
                      </div>
                      <div
                        className={`change-badge ${isPositive ? 'positive' : 'negative'}`}
                        style={{ padding: '2px 7px', fontSize: '0.72rem', marginTop: 2 }}
                      >
                        {isPositive ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                        {isPositive ? '+' : ''}
                        {Number(stock.changePercent).toFixed(2)}%
                      </div>
                    </div>
                    <button
                      type="button"
                      className="star-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveStock(stock.symbol);
                      }}
                      title={`Remove ${stock.symbol}`}
                      aria-label={`Remove ${stock.symbol} from watchlist`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="card" style={{ padding: 20, marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>Add Stock to Watchlist</h3>
            <p className="section-subtitle">
              Track real-time or demo price movements across your priority equities
            </p>
          </div>

          <form onSubmit={handleQuickAdd} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <select
              value={selectedToAdd}
              onChange={(e) => setSelectedToAdd(e.target.value)}
              aria-label="Select a stock to add"
              style={{
                minWidth: 240,
                height: 40,
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                background: 'rgba(11, 17, 32, 0.8)',
                color: 'var(--text-main)',
                padding: '0 12px',
                fontSize: '0.86rem',
              }}
            >
              <option value="">Select company or symbol...</option>
              {availableToAdd.map((s) => (
                <option key={s.symbol} value={s.symbol}>
                  {s.symbol} — {s.name} (${s.price.toFixed(2)})
                </option>
              ))}
            </select>
            <button type="submit" className="btn btn-primary" disabled={!selectedToAdd}>
              <Plus size={16} />
              Add to Watchlist
            </button>
          </form>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="card" style={{ padding: 42, textAlign: 'center' }}>
          <Star size={34} color="var(--text-muted)" style={{ marginBottom: 10 }} />
          <h3 style={{ margin: '0 0 6px' }}>No Watchlist Stocks Saved</h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Use the selector above or star any company from Top Trending Stocks.
          </p>
        </div>
      ) : (
        <div className="watchlist-grid">
          {items.map((stock) => {
            const isPositive = stock.changePercent >= 0;
            return (
              <div key={stock.symbol} className="card card-interactive" style={{ padding: 20 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      className="company-logo"
                      style={{ background: stock.logoBg, color: stock.logoColor }}
                    >
                      {stock.logoText}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1rem' }}>{stock.symbol}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        {stock.name}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="star-btn"
                    onClick={() => onRemoveStock(stock.symbol)}
                    title="Remove from Watchlist"
                    aria-label={`Remove ${stock.symbol}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    marginBottom: 16,
                  }}
                >
                  <span className="tabular-nums" style={{ fontSize: '1.55rem', fontWeight: 700 }}>
                    ${Number(stock.price).toFixed(2)}
                  </span>
                  <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
                    {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {isPositive ? '+' : ''}
                    {Number(stock.changePercent).toFixed(2)}%
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: 12,
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Mkt Cap: {stock.marketCap}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onSelectStock(stock.symbol)}
                  >
                    <Eye size={14} />
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
