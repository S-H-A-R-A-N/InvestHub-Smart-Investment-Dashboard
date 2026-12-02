import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;
  return (
    <div
      style={{
        background: 'rgba(11, 17, 32, 0.96)',
        border: '1px solid rgba(148, 163, 184, 0.25)',
        borderRadius: 10,
        padding: '10px 13px',
        boxShadow: '0 14px 30px rgba(0,0,0,0.55)',
      }}
    >
      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
        {label}
      </div>
      <div
        className="tabular-nums"
        style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text-main)' }}
      >
        ${Number(point.price).toFixed(2)}
      </div>
      {point.volume !== undefined && (
        <div style={{ fontSize: '0.72rem', color: 'var(--accent-primary)', marginTop: 2 }}>
          Vol: {point.volume}M
        </div>
      )}
    </div>
  );
}

export default function StockChart({
  data,
  isPositive = true,
  loading = false,
  tall = false,
  gradientKey = 'main',
}) {
  if (loading) {
    return <div className={`skeleton chart-box ${tall ? 'tall' : ''}`} />;
  }

  if (!data || data.length === 0) {
    return (
      <div
        className={`chart-box ${tall ? 'tall' : ''}`}
        style={{
          display: 'grid',
          placeItems: 'center',
          color: 'var(--text-secondary)',
          border: '1px dashed var(--border-subtle)',
          borderRadius: 12,
        }}
      >
        No historical chart points available.
      </div>
    );
  }

  const lineColor = isPositive ? '#00C987' : '#FF5C70';
  const gradId = `stock-grad-${gradientKey}`;

  const prices = data.map((d) => d.price);
  const minVal = Math.min(...prices);
  const maxVal = Math.max(...prices);
  const pad = Math.max((maxVal - minVal) * 0.14, 1);

  return (
    <div className={`chart-box ${tall ? 'tall' : ''}`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={lineColor} stopOpacity={0.34} />
              <stop offset="95%" stopColor={lineColor} stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148, 163, 184, 0.08)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            stroke="#64748b"
            tick={{ fill: '#94A3B8', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            minTickGap={24}
          />
          <YAxis
            domain={[minVal - pad, maxVal + pad]}
            stroke="#64748b"
            tick={{ fill: '#94A3B8', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={56}
            tickFormatter={(val) => `$${val.toFixed(0)}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="price"
            stroke={lineColor}
            strokeWidth={2.4}
            fill={`url(#${gradId})`}
            activeDot={{ r: 5, fill: lineColor, stroke: '#0B1120', strokeWidth: 2 }}
            animationDuration={650}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
