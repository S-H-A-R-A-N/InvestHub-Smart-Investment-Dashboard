import React, { useState } from 'react';
import { Settings, ShieldCheck, KeyRound, BellRing } from 'lucide-react';

export default function SettingsPage({ apiStatus, onSavePreferences }) {
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [compactTables, setCompactTables] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title">
            <Settings size={20} color="var(--accent-primary)" />
            Terminal Preferences &amp; API Status
          </h2>
          <p className="section-subtitle">
            Manage Apex Wealth Management workspace settings and market data connectivity
          </p>
        </div>
      </div>

      <div className="two-col-grid">
        <div className="card" style={{ padding: 22 }}>
          <h3 className="section-title" style={{ marginBottom: 12 }}>
            <KeyRound size={18} color="var(--accent-primary)" />
            Market Data Integration
          </h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            InvestHub connects to Alpha Vantage REST endpoints through environment configuration (
            <code>VITE_ALPHA_VANTAGE_API_KEY</code>) or a secure backend proxy (
            <code>VITE_API_PROXY_URL</code>). API keys are never hardcoded in source files.
          </p>
          <div className="stat-tile" style={{ marginTop: 14 }}>
            <div className="metric-cell-label">Current Connection Mode</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
              <ShieldCheck
                size={16}
                color={apiStatus.configured ? 'var(--positive)' : '#fbbf24'}
              />
              <span style={{ fontWeight: 600 }}>{apiStatus.label}</span>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <h3 className="section-title" style={{ marginBottom: 14 }}>
            <BellRing size={18} color="var(--accent-primary)" />
            Workspace Controls
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: 10,
                background: 'rgba(11,17,32,0.5)',
                border: '1px solid var(--border-subtle)',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: '0.88rem' }}>Price Movement Toast Alerts</span>
              <input
                type="checkbox"
                checked={alertsEnabled}
                onChange={(e) => setAlertsEnabled(e.target.checked)}
              />
            </label>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: 10,
                background: 'rgba(11,17,32,0.5)',
                border: '1px solid var(--border-subtle)',
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: '0.88rem' }}>High-Density Table Layout</span>
              <input
                type="checkbox"
                checked={compactTables}
                onChange={(e) => setCompactTables(e.target.checked)}
              />
            </label>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => onSavePreferences({ alertsEnabled, compactTables })}
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
