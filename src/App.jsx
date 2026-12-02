import React, { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ToastContainer from './components/ToastContainer';
import TradeModal from './components/TradeModal';
import MarketOverview from './components/MarketOverview';
import StockTable from './components/StockTable';
import Dashboard from './pages/Dashboard';
import StockDetails from './pages/StockDetails';
import WatchlistPage from './pages/WatchlistPage';
import MarketNewsPage from './pages/MarketNewsPage';
import ExplorePage from './pages/ExplorePage';
import PortfolioPage from './pages/PortfolioPage';
import SettingsPage from './pages/SettingsPage';
import { SAMPLE_STOCKS, TRENDING_SYMBOLS } from './data/mockData';
import {
  getApiConfigStatus,
  getHistoricalPrices,
  getStockBundle,
  getTrendingStocks,
} from './services/stockApi';

const WATCHLIST_STORAGE_KEY = 'investhub_apex_watchlist_v1';

function loadInitialWatchlist() {
  try {
    const raw = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage read errors and fall back to defaults
  }
  return ['AAPL', 'NVDA', 'MSFT'];
}

export default function App() {
  const apiStatus = getApiConfigStatus();

  const [activeNav, setActiveNav] = useState('overview');
  const [selectedSymbol, setSelectedSymbol] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [watchlist, setWatchlist] = useState(loadInitialWatchlist);
  const [trendingStocks, setTrendingStocks] = useState(() =>
    TRENDING_SYMBOLS.map((s) => SAMPLE_STOCKS[s])
  );
  const [trendingLoading, setTrendingLoading] = useState(true);
  const [trendingSource, setTrendingSource] = useState('demo');
  const [apiBanner, setApiBanner] = useState(null);

  const [featuredStock, setFeaturedStock] = useState(SAMPLE_STOCKS.AAPL);
  const [featuredHistory, setFeaturedHistory] = useState([]);
  const [featuredTimeframe, setFeaturedTimeframe] = useState('1M');
  const [featuredLoading, setFeaturedLoading] = useState(true);

  const [orderIntent, setOrderIntent] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', title = '') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type, title }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [watchlist]);

  useEffect(() => {
    let cancelled = false;
    setTrendingLoading(true);
    setFeaturedLoading(true);

    Promise.all([getTrendingStocks(), getStockBundle('AAPL', '1M')])
      .then(([trendRes, featRes]) => {
        if (cancelled) return;
        setTrendingStocks(trendRes.stocks);
        setTrendingSource(trendRes.source);
        setTrendingLoading(false);

        setFeaturedStock(featRes.stock);
        setFeaturedHistory(featRes.history);
        setFeaturedLoading(false);

        if (trendRes.rateLimited || featRes.rateLimited) {
          setApiBanner({
            type: 'warning',
            text: 'Alpha Vantage API rate limit reached — seamlessly displaying cached & demo market data.',
          });
        } else if (trendRes.error && apiStatus.configured) {
          setApiBanner({
            type: 'error',
            text: `Live API warning: ${trendRes.error}. Showing fallback demo data.`,
          });
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setTrendingLoading(false);
        setFeaturedLoading(false);
        setApiBanner({
          type: 'error',
          text: err.message || 'Unable to reach market data API. Showing demo data.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [apiStatus.configured]);

  const handleFeaturedTimeframeChange = async (tf) => {
    setFeaturedTimeframe(tf);
    setFeaturedLoading(true);
    const res = await getHistoricalPrices(featuredStock.symbol, tf, featuredStock);
    setFeaturedHistory(res.series);
    setFeaturedLoading(false);
  };

  const handleToggleWatchlist = (symbol) => {
    const upper = symbol.toUpperCase();
    setWatchlist((prev) => {
      const exists = prev.includes(upper);
      if (exists) {
        addToast(`${upper} removed from your watchlist.`, 'info', 'Watchlist Updated');
        return prev.filter((s) => s !== upper);
      }
      addToast(`${upper} added to your watchlist.`, 'success', 'Watchlist Updated');
      return [...prev, upper];
    });
  };

  const handleAddWatchlist = (symbol) => {
    const upper = symbol.toUpperCase();
    setWatchlist((prev) => {
      if (prev.includes(upper)) return prev;
      addToast(`${upper} added to your watchlist.`, 'success', 'Watchlist Updated');
      return [...prev, upper];
    });
  };

  const handleRemoveWatchlist = (symbol) => {
    const upper = symbol.toUpperCase();
    setWatchlist((prev) => prev.filter((s) => s !== upper));
    addToast(`${upper} removed from your watchlist.`, 'info', 'Watchlist Updated');
  };

  const handleSelectStock = (symbol) => {
    setSelectedSymbol(symbol.toUpperCase());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (navId) => {
    setSelectedSymbol(null);
    setActiveNav(navId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDemoOrderConfirm = ({ side, stock, shares, total }) => {
    setOrderIntent(null);
    addToast(
      `Demo ${side} order submitted: ${shares} shares of ${stock.symbol} ($${total.toFixed(2)}).`,
      'success',
      'Apex Demo Execution'
    );
  };

  const renderMainContent = () => {
    if (selectedSymbol) {
      return (
        <StockDetails
          symbol={selectedSymbol}
          onBack={() => setSelectedSymbol(null)}
          onSelectStock={handleSelectStock}
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
          onDemoOrder={(side, stock) => setOrderIntent({ side, stock })}
        />
      );
    }

    switch (activeNav) {
      case 'market-watch':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <MarketOverview apiConfigured={apiStatus.configured} />
            <StockTable
              stocks={trendingStocks}
              loading={trendingLoading}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
              onViewStock={handleSelectStock}
              title="Market Watch Screener"
              subtitle="Real-time price sorting and daily performance leaders"
              dataSource={trendingSource}
            />
          </div>
        );
      case 'explore':
        return (
          <ExplorePage
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
            onViewStock={handleSelectStock}
            dataSource={trendingSource}
          />
        );
      case 'watchlist':
        return (
          <WatchlistPage
            watchlistSymbols={watchlist}
            stockCatalog={trendingStocks}
            onSelectStock={handleSelectStock}
            onAddStock={handleAddWatchlist}
            onRemoveStock={handleRemoveWatchlist}
          />
        );
      case 'portfolio':
        return (
          <PortfolioPage stockCatalog={trendingStocks} onSelectStock={handleSelectStock} />
        );
      case 'news':
        return <MarketNewsPage />;
      case 'settings':
        return (
          <SettingsPage
            apiStatus={apiStatus}
            onSavePreferences={() =>
              addToast('Workspace preferences saved.', 'success', 'Settings Updated')
            }
          />
        );
      case 'overview':
      default:
        return (
          <Dashboard
            apiConfigured={apiStatus.configured}
            featuredStock={featuredStock}
            featuredHistory={featuredHistory}
            featuredTimeframe={featuredTimeframe}
            onFeaturedTimeframeChange={handleFeaturedTimeframeChange}
            featuredLoading={featuredLoading}
            trendingStocks={trendingStocks}
            trendingLoading={trendingLoading}
            trendingSource={trendingSource}
            watchlistSymbols={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
            onAddWatchlist={handleAddWatchlist}
            onRemoveWatchlist={handleRemoveWatchlist}
            onSelectStock={handleSelectStock}
            onNavigate={handleNavigate}
            onDemoOrder={(side, stock) => setOrderIntent({ side, stock })}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeNav={selectedSymbol ? 'explore' : activeNav}
        onNavigate={handleNavigate}
        watchlistCount={watchlist.length}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={() =>
          addToast('Demo session active for Alex Morgan (Apex Wealth Management).', 'info', 'Session')
        }
      />

      <div className="main-wrapper">
        <Navbar
          onSelectStock={handleSelectStock}
          onToggleSidebar={() => setSidebarOpen(true)}
          apiStatus={apiStatus}
          onShowNotificationsToast={() =>
            addToast('All market alerts marked as read.', 'info', 'Notifications')
          }
        />

        <main className="content-area">
          {apiBanner && (
            <div className={`alert-banner ${apiBanner.type === 'error' ? 'error' : ''}`}>
              <span>{apiBanner.text}</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setApiBanner(null)}
              >
                Dismiss
              </button>
            </div>
          )}

          {renderMainContent()}
        </main>
      </div>

      <TradeModal
        orderIntent={orderIntent}
        onClose={() => setOrderIntent(null)}
        onConfirm={handleDemoOrderConfirm}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
