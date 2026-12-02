import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  Bell,
  Menu,
  X,
  Loader2,
  ArrowUpRight,
  ArrowDownRight,
  Database,
} from 'lucide-react';
import { searchStocks } from '../services/stockApi';

const SAMPLE_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'NVIDIA (NVDA) up +3.25%',
    detail: 'Crossed $185.60 intraday resistance on elevated volume.',
    time: '4m ago',
  },
  {
    id: 'n2',
    title: 'Apple (AAPL) Watchlist Alert',
    detail: 'Trading at $245.50 (+2.45%) ahead of institutional rebalancing.',
    time: '22m ago',
  },
  {
    id: 'n3',
    title: 'Apex Research Briefing',
    detail: 'Q4 Global Equity & Fixed Income Outlook published.',
    time: '1h ago',
  },
];

export default function Navbar({
  onSelectStock,
  onToggleSidebar,
  apiStatus,
  onShowNotificationsToast,
}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchMeta, setSearchMeta] = useState({ source: 'demo', error: null });
  const [notifOpen, setNotifOpen] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setIsSearching(false);
      return undefined;
    }

    let cancelled = false;
    setIsSearching(true);
    const timer = setTimeout(async () => {
      const res = await searchStocks(trimmed);
      if (!cancelled) {
        setResults(res.results);
        setSearchMeta({ source: res.source, error: res.error });
        setIsSearching(false);
        setDropdownOpen(true);
      }
    }, 240);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const handleChooseStock = (symbol) => {
    setDropdownOpen(false);
    setQuery('');
    onSelectStock(symbol);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="welcome-title">Welcome back, Alex!</h1>
          <p className="welcome-subtitle">Your financial market overview.</p>
        </div>
      </div>

      <div className="topbar-center" ref={searchRef}>
        <div className="search-input-wrap">
          <Search size={17} className="search-icon" />
          <input
            type="text"
            className="global-search-input"
            placeholder="Search stocks by company name or symbol..."
            value={query}
            onFocus={() => {
              if (query.trim()) setDropdownOpen(true);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.trim()) setDropdownOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setDropdownOpen(false);
              } else if (e.key === 'Enter' && results.length > 0) {
                handleChooseStock(results[0].symbol);
              }
            }}
            aria-label="Global stock search"
          />
          {isSearching ? (
            <Loader2
              size={16}
              className="search-clear-btn"
              style={{ animation: 'spin 1s linear infinite' }}
            />
          ) : (
            query && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => {
                  setQuery('');
                  setResults([]);
                  setDropdownOpen(false);
                }}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )
          )}
        </div>

        {dropdownOpen && query.trim() && (
          <div className="search-dropdown" role="listbox" aria-label="Stock suggestions">
            <div className="search-dropdown-header">
              <span>Search Suggestions</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Database size={11} />
                {searchMeta.source === 'live' ? 'Live API' : 'Demo Data'}
              </span>
            </div>

            {isSearching ? (
              <div className="search-empty">Searching global equities...</div>
            ) : results.length === 0 ? (
              <div className="search-empty">
                No stocks found matching &ldquo;{query}&rdquo;. Try AAPL, MSFT, NVDA, AMZN, TSLA, or
                GOOGL.
              </div>
            ) : (
              results.map((item) => {
                const hasQuote = typeof item.price === 'number';
                const isPositive = (item.changePercent ?? 0) >= 0;
                return (
                  <button
                    key={item.symbol}
                    type="button"
                    className="search-result-item"
                    onClick={() => handleChooseStock(item.symbol)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                      <div
                        className="company-logo sm"
                        style={{ background: item.logoBg, color: item.logoColor }}
                      >
                        {item.logoText}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{item.symbol}</div>
                        <div
                          style={{
                            fontSize: '0.76rem',
                            color: 'var(--text-secondary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.name} · {item.exchange}
                        </div>
                      </div>
                    </div>
                    {hasQuote ? (
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div className="tabular-nums" style={{ fontWeight: 600, fontSize: '0.86rem' }}>
                          ${item.price.toFixed(2)}
                        </div>
                        <div
                          className={`change-badge ${isPositive ? 'positive' : 'negative'}`}
                          style={{ padding: '2px 7px', fontSize: '0.72rem', marginTop: 2 }}
                        >
                          {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                          {isPositive ? '+' : ''}
                          {item.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)' }}>
                        View Quote
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      <div className="topbar-right">
        <div
          className="market-status-pill"
          title={
            apiStatus.configured
              ? 'Connected to live Alpha Vantage REST API'
              : 'No API key detected — displaying realistic demo market data'
          }
        >
          <span className={`status-dot ${apiStatus.configured ? '' : 'demo'}`} />
          <span>{apiStatus.configured ? 'Live Market Feed' : 'Market Open · Demo Data'}</span>
        </div>

        <div className="notif-wrapper" ref={notifRef}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="notif-dot" />
          </button>

          {notifOpen && (
            <div className="notif-popover">
              <div className="search-dropdown-header">
                <span>Market Alerts</span>
                <button
                  type="button"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--accent-primary)',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    setNotifOpen(false);
                    onShowNotificationsToast();
                  }}
                >
                  Mark read
                </button>
              </div>
              {SAMPLE_NOTIFICATIONS.map((n) => (
                <div key={n.id} className="notif-item">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontWeight: 600,
                      marginBottom: 3,
                    }}
                  >
                    <span>{n.title}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{n.time}</span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                    {n.detail}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          className="avatar-circle"
          title="Alex Morgan · Premium Investor"
          style={{ width: 39, height: 39, cursor: 'pointer' }}
        >
          AM
        </div>
      </div>
    </header>
  );
}
