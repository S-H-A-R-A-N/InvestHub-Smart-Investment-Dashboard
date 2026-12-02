import React, { useState } from 'react';
import { X, ShieldAlert } from 'lucide-react';

export default function TradeModal({ orderIntent, onClose, onConfirm }) {
  const [shares, setShares] = useState(10);

  if (!orderIntent) return null;

  const { side, stock } = orderIntent;
  const isBuy = side === 'BUY';
  const total = (Number(shares) || 0) * stock.price;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
              {isBuy ? 'Buy' : 'Sell'} {stock.symbol} (Demo Order)
            </h3>
            <p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {stock.name} · Current Price ${stock.price.toFixed(2)}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            style={{ width: 32, height: 32 }}
            onClick={onClose}
            aria-label="Close order modal"
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            padding: '10px 12px',
            borderRadius: 10,
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            fontSize: '0.78rem',
            color: '#fde68a',
            marginBottom: 16,
          }}
        >
          <ShieldAlert size={16} style={{ flexShrink: 0 }} />
          <span>Demonstration ticket only — no real brokerage execution occurs.</span>
        </div>

        <label
          htmlFor="demo-share-qty"
          style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 6 }}
        >
          Quantity (Shares)
        </label>
        <input
          id="demo-share-qty"
          type="number"
          min="1"
          max="10000"
          value={shares}
          onChange={(e) => setShares(Math.max(1, Number(e.target.value)))}
          style={{
            width: '100%',
            height: 42,
            borderRadius: 10,
            border: '1px solid var(--border-strong)',
            background: 'rgba(11, 17, 32, 0.85)',
            color: 'var(--text-main)',
            padding: '0 14px',
            fontSize: '0.95rem',
            marginBottom: 16,
          }}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: 10,
            background: 'rgba(11, 17, 32, 0.6)',
            border: '1px solid var(--border-subtle)',
            marginBottom: 18,
          }}
        >
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Estimated Order Value
          </span>
          <span className="tabular-nums" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
            ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={`btn ${isBuy ? 'btn-buy' : 'btn-sell'}`}
            onClick={() => onConfirm({ side, stock, shares, total })}
          >
            Confirm Demo {isBuy ? 'Buy' : 'Sell'}
          </button>
        </div>
      </div>
    </div>
  );
}
