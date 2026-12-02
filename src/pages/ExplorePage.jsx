import React, { useMemo, useState } from 'react';
import { Compass } from 'lucide-react';
import { SAMPLE_STOCKS } from '../data/mockData';
import StockTable from '../components/StockTable';

export default function ExplorePage({
  watchlist,
  onToggleWatchlist,
  onViewStock,
  dataSource,
}) {
  const [sectorFilter, setSectorFilter] = useState('All');

  const allStocks = useMemo(() => Object.values(SAMPLE_STOCKS), []);
  const sectors = useMemo(
    () => ['All', ...Array.from(new Set(allStocks.map((s) => s.sector)))],
    [allStocks]
  );

  const filtered = useMemo(
    () =>
      sectorFilter === 'All'
        ? allStocks
        : allStocks.filter((s) => s.sector === sectorFilter),
    [allStocks, sectorFilter]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title">
            <Compass size={20} color="var(--accent-primary)" />
            Explore Global Equities
          </h2>
          <p className="section-subtitle">
            Browse institutional-grade coverage across Technology, Financial Services, and Consumer leaders
          </p>
        </div>

        <div className="category-pills">
          {sectors.map((sec) => (
            <button
              key={sec}
              type="button"
              className={`category-pill ${sectorFilter === sec ? 'active' : ''}`}
              onClick={() => setSectorFilter(sec)}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      <StockTable
        stocks={filtered}
        loading={false}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
        onViewStock={onViewStock}
        title="Equity Universe"
        subtitle={`Showing ${filtered.length} companies (${sectorFilter})`}
        dataSource={dataSource}
      />
    </div>
  );
}
