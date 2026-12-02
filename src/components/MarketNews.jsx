import React, { useEffect, useState } from 'react';
import { Calendar, Newspaper, ArrowRight, X, ExternalLink } from 'lucide-react';
import { getMarketNews } from '../services/stockApi';

const CATEGORIES = ['All', 'Technology', 'Banking', 'Global Markets', 'Cryptocurrency'];

export default function MarketNews({ limit = null, onViewAll = null }) {
  const [category, setCategory] = useState('All');
  const [articles, setArticles] = useState([]);
  const [source, setSource] = useState('demo');
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getMarketNews(category).then((res) => {
      if (!cancelled) {
        setArticles(limit ? res.articles.slice(0, limit) : res.articles);
        setSource(res.source);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [category, limit]);

  return (
    <section aria-label="Market News">
      <div className="section-header">
        <div>
          <h2 className="section-title">
            <Newspaper size={18} color="var(--accent-primary)" />
            Market News & Briefings
            <span className={`data-source-badge ${source === 'live' ? 'live' : 'demo'}`}>
              {source === 'live' ? 'Live News' : 'Sample News'}
            </span>
          </h2>
          <p className="section-subtitle">
            Curated financial headlines across equities, banking, and global macro
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="category-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          {onViewAll && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onViewAll}>
              All News
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="news-grid">
          {Array.from({ length: limit || 4 }).map((_, idx) => (
            <div key={`news-skel-${idx}`} className="card news-card">
              <div className="skeleton" style={{ height: 20, width: '40%' }} />
              <div className="skeleton" style={{ height: 48, width: '100%' }} />
              <div className="skeleton" style={{ height: 60, width: '100%' }} />
            </div>
          ))}
        </div>
      ) : (
        <div className="news-grid">
          {articles.map((article) => (
            <article key={article.id} className="card card-interactive news-card">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      padding: '3px 9px',
                      borderRadius: 999,
                      background: 'rgba(0, 214, 163, 0.12)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    {article.category}
                  </span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--text-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <Calendar size={12} />
                    {article.date}
                  </span>
                </div>

                <h3
                  style={{
                    margin: '0 0 8px',
                    fontSize: '0.98rem',
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  {article.headline}
                </h3>
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--accent-primary)',
                    fontWeight: 500,
                    marginBottom: 10,
                  }}
                >
                  {article.company}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.55,
                  }}
                >
                  {article.description}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: 12,
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {article.isDemo ? 'Sample Dispatch' : 'Verified Wire'} · {article.readTime}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setSelectedArticle(article)}
                >
                  <span>Read More</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedArticle && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedArticle(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 14,
              }}
            >
              <span className={`data-source-badge ${selectedArticle.isDemo ? 'demo' : 'live'}`}>
                {selectedArticle.isDemo ? 'Sample News Briefing' : 'Live News'}
              </span>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 32, height: 32 }}
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', marginBottom: 6 }}>
              {selectedArticle.category} · {selectedArticle.company} · {selectedArticle.date}
            </div>
            <h3 style={{ margin: '0 0 14px', fontSize: '1.15rem', lineHeight: 1.4 }}>
              {selectedArticle.headline}
            </h3>
            <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {selectedArticle.description}
            </p>
            <p style={{ margin: '0 0 20px', color: 'var(--text-main)', lineHeight: 1.7, fontSize: '0.9rem' }}>
              {selectedArticle.fullText}
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              {selectedArticle.url && (
                <a
                  href={selectedArticle.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  <span>Source Link</span>
                  <ExternalLink size={13} />
                </a>
              )}
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setSelectedArticle(null)}
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
