import React from 'react';
import { Briefcase, ArrowUpRight, ArrowDownRight, Eye } from 'lucide-react';
import { INITIAL_PORTFOLIO, SAMPLE_STOCKS } from '../data/mockData';

export default function PortfolioPage({ stockCatalog, onSelectStock }) {
  const holdings = INITIAL_PORTFOLIO.map((pos) => {
    const quote =
      stockCatalog.find((s) => s.symbol === pos.symbol) || SAMPLE_STOCKS[pos.symbol];
    const currentPrice = quote?.price || pos.avgCost;
    const marketValue = currentPrice * pos.shares;
    const costBasis = pos.avgCost * pos.shares;
    const totalReturn = marketValue - costBasis;
    const totalReturnPct = (totalReturn / costBasis) * 100;

    return {
      ...pos,
      quote,
      currentPrice,
      marketValue,
      costBasis,
      totalReturn,
      totalReturnPct,
    };
  });

  const totalValue = holdings.reduce((sum, h) => sum + h.marketValue, 0);
  const totalCost = holdings.reduce((sum, h) => sum + h.costBasis, 0);
  const totalGain = totalValue - totalCost;
  const totalGainPct = totalCost ? (totalGain / totalCost) * 100 : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title">
            <Briefcase size={20} color="var(--accent-primary)" />
            Apex Wealth Portfolio
          </h2>
          <p className="section-subtitle">
            Sample wealth allocation overview for Alex Morgan · Premium Investor
          </p>
        </div>
        <span className="data-source-badge demo">Sample Portfolio</span>
      </div>

      <div className="three-col-grid">
        <div className="card" style={{ padding: 20 }}>
          <div className="metric-cell-label">Total Portfolio Value</div>
          <div className="tabular-nums" style={{ fontSize: '1.65rem', fontWeight: 800 }}>
            ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Across {holdings.length} core equity positions
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div className="metric-cell-label">Total Unrealized P&amp;L</div>
          <div
            className="tabular-nums"
            style={{
              fontSize: '1.65rem',
              fontWeight: 800,
              color: totalGain >= 0 ? 'var(--positive)' : 'var(--negative)',
            }}
          >
            {totalGain >= 0 ? '+' : ''}$
            {totalGain.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--positive)', marginTop: 4 }}>
            +{totalGainPct.toFixed(2)}% cumulative return
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div className="metric-cell-label">Cash &amp; Buying Power (Demo)</div>
          <div className="tabular-nums" style={{ fontSize: '1.65rem', fontWeight: 800 }}>
            $42,850.00
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Apex Wealth Sweep Account
          </div>
        </div>
      </div>

      <div className="card table-card">
        <h3 className="section-title" style={{ marginBottom: 14 }}>
          Holdings Breakdown
        </h3>
        <div className="table-responsive">
          <table className="stock-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Shares</th>
                <th>Avg Cost</th>
                <th>Current Price</th>
                <th>Market Value</th>
                <th>Total Return</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((h) => {
                const isPos = h.totalReturn >= 0;
                return (
                  <tr key={h.symbol}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                          className="company-logo sm"
                          style={{
                            background: h.quote?.logoBg,
                            color: h.quote?.logoColor,
                          }}
                        >
                          {h.quote?.logoText || h.symbol.slice(0, 2)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700 }}>{h.symbol}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            {h.quote?.shortName || h.symbol}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="tabular-nums">{h.shares}</td>
                    <td className="tabular-nums">${h.avgCost.toFixed(2)}</td>
                    <td className="tabular-nums" style={{ fontWeight: 600 }}>
                      ${h.currentPrice.toFixed(2)}
                    </td>
                    <td className="tabular-nums" style={{ fontWeight: 600 }}>
                      ${h.marketValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td>
                      <span className={`change-badge ${isPos ? 'positive' : 'negative'}`}>
                        {isPos ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                        {isPos ? '+' : ''}
                        {h.totalReturnPct.toFixed(2)}%
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onSelectStock(h.symbol)}
                      >
                        <Eye size={14} />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
