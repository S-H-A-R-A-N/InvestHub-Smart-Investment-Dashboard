import React from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Info } from 'lucide-react';
import { MARKET_INDICES } from '../data/mockData';

export default function MarketOverview({ apiConfigured }) {
  return (
    <section aria-label="Market Overview">
      <div className="section-header">
        <div>
          <h2 className="section-title">Market Overview</h2>
          <p className="section-subtitle">Global equity benchmark performance</p>
        </div>
        <span className={`data-source-badge ${apiConfigured ? 'live' : 'demo'}`}>
          <Info size={12} />
          {apiConfigured ? 'Index Benchmarks (Sample Snapshot)' : 'Sample Values · Demo Data'}
        </span>
      </div>

      <div className="market-overview-grid">
        {MARKET_INDICES.map((index) => {
          const isPositive = index.changePercent >= 0;
          const strokeColor = isPositive ? '#00C987' : '#FF5C70';
          const gradId = `spark-${index.id}`;
          const chartData = index.sparkline.map((v, i) => ({ i, v }));

          return (
            <div key={index.id} className="card card-interactive index-card">
              <div className="index-top">
                <div>
                  <div className="index-name">{index.name}</div>
                  <div className="index-region">{index.region}</div>
                </div>
                <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
                  {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                  {isPositive ? '+' : ''}
                  {index.changePercent.toFixed(2)}%
                </span>
              </div>

              <div className="index-bottom">
                <div>
                  <div className="index-value tabular-nums">{index.formattedValue}</div>
                  <div
                    className="tabular-nums"
                    style={{
                      fontSize: '0.76rem',
                      color: isPositive ? 'var(--positive)' : 'var(--negative)',
                      marginTop: 3,
                      fontWeight: 500,
                    }}
                  >
                    {index.changePoints} pts today
                  </div>
                </div>

                <div className="index-sparkline" aria-hidden="true">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 4, right: 2, left: 2, bottom: 2 }}>
                      <defs>
                        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={strokeColor} stopOpacity={0.38} />
                          <stop offset="100%" stopColor={strokeColor} stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="v"
                        stroke={strokeColor}
                        strokeWidth={2}
                        fill={`url(#${gradId})`}
                        isAnimationActive
                        animationDuration={750}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
