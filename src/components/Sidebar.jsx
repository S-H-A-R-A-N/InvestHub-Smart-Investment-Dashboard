import React from 'react';
import {
  LayoutDashboard,
  Activity,
  Compass,
  Star,
  Briefcase,
  Newspaper,
  Settings,
  TrendingUp,
  LogOut,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'market-watch', label: 'Market Watch', icon: Activity },
  { id: 'explore', label: 'Explore Stocks', icon: Compass },
  { id: 'watchlist', label: 'My Watchlist', icon: Star, showBadge: true },
  { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
  { id: 'news', label: 'Market News', icon: Newspaper },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({
  activeNav,
  onNavigate,
  watchlistCount,
  isOpen,
  onClose,
  onLogout,
}) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <div
            className="brand-lockup"
            onClick={() => {
              onNavigate('overview');
              onClose();
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onNavigate('overview');
                onClose();
              }
            }}
          >
            <div className="brand-icon">
              <TrendingUp size={21} strokeWidth={2.4} />
            </div>
            <div>
              <div className="brand-title">InvestHub</div>
              <div className="brand-subtitle">Apex Wealth Management</div>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-section-label">Wealth Terminal</div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
              >
                <span className="nav-item-left">
                  <Icon size={18} className="nav-icon" />
                  <span>{item.label}</span>
                </span>
                {item.showBadge && watchlistCount > 0 && (
                  <span className="nav-badge tabular-nums">{watchlistCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile-card">
            <div className="avatar-circle" aria-hidden="true">
              AM
            </div>
            <div className="user-meta">
              <div className="user-name">Alex Morgan</div>
              <div className="user-role">Premium Investor</div>
            </div>
          </div>
          <button type="button" className="logout-btn" onClick={onLogout}>
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
