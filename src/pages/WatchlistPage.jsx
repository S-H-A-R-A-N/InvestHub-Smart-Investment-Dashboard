import React from 'react';
import { Star } from 'lucide-react';
import Watchlist from '../components/Watchlist';

export default function WatchlistPage({
  watchlistSymbols,
  stockCatalog,
  onSelectStock,
  onAddStock,
  onRemoveStock,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title">
            <Star size={20} color="#fbbf24" fill="#fbbf24" />
            My Watchlist
          </h2>
          <p className="section-subtitle">
            Monitor your selected equities. Preferences persist automatically in localStorage.
          </p>
        </div>
        <span className="data-source-badge live tabular-nums">
          {watchlistSymbols.length} Tracked Equities
        </span>
      </div>

      <Watchlist
        watchlistSymbols={watchlistSymbols}
        stockCatalog={stockCatalog}
        onSelectStock={onSelectStock}
        onAddStock={onAddStock}
        onRemoveStock={onRemoveStock}
      />
    </div>
  );
}
