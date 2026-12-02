import axios from 'axios';
import {
  SAMPLE_NEWS,
  SAMPLE_STOCKS,
  TRENDING_SYMBOLS,
  generateHistoricalSeries,
} from '../data/mockData';

// Read API credentials strictly from Vite environment variables or an optional proxy URL.
// Never hardcode API keys directly in source files.
const ENV_API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY?.trim() || '';
const PROXY_BASE_URL = import.meta.env.VITE_API_PROXY_URL?.trim() || '';
const ALPHA_VANTAGE_URL = 'https://www.alphavantage.co/query';

const CACHE_TTL_MS = 5 * 60 * 1000;
const responseCache = new Map();

function getCached(key) {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    responseCache.delete(key);
    return null;
  }
  return entry.value;
}

function setCached(key, value) {
  responseCache.set(key, { value, timestamp: Date.now() });
}

export function getApiConfigStatus() {
  if (PROXY_BASE_URL) {
    return { configured: true, mode: 'proxy', label: 'Live API (Proxy)' };
  }
  if (ENV_API_KEY) {
    return { configured: true, mode: 'env', label: 'Live Alpha Vantage' };
  }
  return { configured: false, mode: 'demo', label: 'Demo Data' };
}

function formatCompactCurrency(num) {
  const n = Number(num);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `$${(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  return `$${n.toLocaleString()}`;
}

function formatCompactVolume(num) {
  const n = Number(num);
  if (!Number.isFinite(n) || n <= 0) return '—';
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(n);
}

function makeLogoMeta(symbol) {
  const clean = (symbol || 'ST').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const palette = [
    'linear-gradient(135deg, #00d6a3, #0284c7)',
    'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    'linear-gradient(135deg, #10b981, #047857)',
    'linear-gradient(135deg, #f59e0b, #b45309)',
    'linear-gradient(135deg, #6366f1, #4338ca)',
  ];
  const idx = clean.charCodeAt(0) % palette.length;
  return {
    logoText: clean.slice(0, 2) || 'ST',
    logoBg: palette[idx],
    logoColor: '#F8FAFC',
  };
}

async function fetchAlphaVantage(params) {
  const cacheKey = JSON.stringify(params);
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const baseUrl = PROXY_BASE_URL || ALPHA_VANTAGE_URL;
  const queryParams = PROXY_BASE_URL
    ? params
    : { ...params, apikey: ENV_API_KEY };

  const response = await axios.get(baseUrl, {
    params: queryParams,
    timeout: 9000,
  });

  const payload = response.data || {};
  if (payload.Note || payload.Information) {
    const rateLimitError = new Error(
      payload.Note || payload.Information || 'Alpha Vantage API rate limit reached.'
    );
    rateLimitError.isRateLimit = true;
    throw rateLimitError;
  }
  if (payload['Error Message']) {
    throw new Error(payload['Error Message']);
  }

  setCached(cacheKey, payload);
  return payload;
}

/**
 * Search stocks by company name or ticker symbol.
 */
export async function searchStocks(query) {
  const trimmed = (query || '').trim();
  if (!trimmed) {
    return { results: [], source: getApiConfigStatus().mode, rateLimited: false, error: null };
  }

  const normalized = trimmed.toLowerCase();
  const localMatches = Object.values(SAMPLE_STOCKS).filter(
    (stock) =>
      stock.symbol.toLowerCase().includes(normalized) ||
      stock.name.toLowerCase().includes(normalized) ||
      stock.shortName.toLowerCase().includes(normalized) ||
      stock.sector.toLowerCase().includes(normalized)
  );

  const { configured } = getApiConfigStatus();
  if (!configured) {
    return {
      results: localMatches.slice(0, 8),
      source: 'demo',
      rateLimited: false,
      error: null,
    };
  }

  try {
    const payload = await fetchAlphaVantage({
      function: 'SYMBOL_SEARCH',
      keywords: trimmed,
    });
    const bestMatches = Array.isArray(payload.bestMatches) ? payload.bestMatches : [];
    const mapped = bestMatches.slice(0, 8).map((item) => {
      const symbol = item['1. symbol'];
      const known = SAMPLE_STOCKS[symbol];
      return {
        symbol,
        name: item['2. name'] || known?.name || symbol,
        shortName: item['2. name'] || known?.shortName || symbol,
        exchange: item['4. region'] || known?.exchange || 'Equity',
        price: known?.price ?? null,
        changePercent: known?.changePercent ?? null,
        ...(known ? {} : makeLogoMeta(symbol)),
        logoText: known?.logoText || makeLogoMeta(symbol).logoText,
        logoBg: known?.logoBg || makeLogoMeta(symbol).logoBg,
        logoColor: known?.logoColor || '#F8FAFC',
        isDemo: false,
      };
    });

    return {
      results: mapped,
      source: 'live',
      rateLimited: false,
      error: null,
    };
  } catch (err) {
    return {
      results: localMatches.slice(0, 8),
      source: 'demo',
      rateLimited: Boolean(err.isRateLimit),
      error: err.message,
    };
  }
}

/**
 * Retrieve global quote for a symbol with demo fallback.
 */
export async function getGlobalQuote(symbol) {
  const upper = (symbol || 'AAPL').toUpperCase();
  const fallback = SAMPLE_STOCKS[upper];
  const { configured } = getApiConfigStatus();

  if (!configured) {
    if (!fallback) {
      throw new Error(`No quote data available for ${upper} in demo mode.`);
    }
    return { quote: fallback, source: 'demo', rateLimited: false, error: null };
  }

  try {
    const payload = await fetchAlphaVantage({
      function: 'GLOBAL_QUOTE',
      symbol: upper,
    });
    const q = payload['Global Quote'];
    if (!q || !q['05. price']) {
      throw new Error(`Live quote unavailable for ${upper}.`);
    }

    const price = Number(q['05. price']);
    const previousClose = Number(q['08. previous close'] || price);
    const changeAmount = Number(q['09. change'] || price - previousClose);
    const changePercent = Number(String(q['10. change percent'] || '0').replace('%', ''));

    const merged = {
      ...(fallback || makeLogoMeta(upper)),
      symbol: upper,
      name: fallback?.name || upper,
      shortName: fallback?.shortName || upper,
      price,
      previousClose,
      open: Number(q['02. open'] || price),
      dayHigh: Number(q['03. high'] || price),
      dayLow: Number(q['04. low'] || price),
      volume: formatCompactVolume(q['06. volume']),
      changeAmount,
      changePercent,
      isDemo: false,
    };

    return { quote: merged, source: 'live', rateLimited: false, error: null };
  } catch (err) {
    if (fallback) {
      return {
        quote: fallback,
        source: 'demo',
        rateLimited: Boolean(err.isRateLimit),
        error: err.message,
      };
    }
    throw err;
  }
}

/**
 * Retrieve company overview fundamentals.
 */
export async function getCompanyOverview(symbol) {
  const upper = (symbol || 'AAPL').toUpperCase();
  const fallback = SAMPLE_STOCKS[upper];
  const { configured } = getApiConfigStatus();

  if (!configured) {
    return { overview: fallback || null, source: 'demo', rateLimited: false, error: null };
  }

  try {
    const payload = await fetchAlphaVantage({
      function: 'OVERVIEW',
      symbol: upper,
    });
    if (!payload || !payload.Symbol) {
      throw new Error(`Overview unavailable for ${upper}.`);
    }

    const marketCapNum = Number(payload.MarketCapitalization || 0);
    const overview = {
      ...(fallback || makeLogoMeta(upper)),
      symbol: payload.Symbol,
      name: payload.Name || fallback?.name || upper,
      shortName: payload.Name || fallback?.shortName || upper,
      description: payload.Description || fallback?.description || 'Publicly traded equity.',
      sector: payload.Sector || fallback?.sector || 'Equities',
      industry: payload.Industry || fallback?.industry || 'General',
      exchange: payload.Exchange || fallback?.exchange || 'US',
      website: payload.OfficialSite || fallback?.website || `https://finance.yahoo.com/quote/${upper}`,
      marketCap: marketCapNum ? formatCompactCurrency(marketCapNum) : fallback?.marketCap || '—',
      marketCapNumeric: marketCapNum || fallback?.marketCapNumeric || 0,
      peRatio: payload.PERatio && payload.PERatio !== 'None' ? payload.PERatio : fallback?.peRatio || '—',
      eps: payload.EPS ? `$${payload.EPS}` : fallback?.eps || '—',
      beta: payload.Beta || fallback?.beta || '—',
      dividendYield: payload.DividendYield
        ? `${(Number(payload.DividendYield) * 100).toFixed(2)}%`
        : fallback?.dividendYield || '0.00%',
      week52High: Number(payload['52WeekHigh']) || fallback?.week52High || 0,
      week52Low: Number(payload['52WeekLow']) || fallback?.week52Low || 0,
      related: fallback?.related || ['AAPL', 'MSFT', 'NVDA', 'GOOGL'],
      isDemo: false,
    };

    return { overview, source: 'live', rateLimited: false, error: null };
  } catch (err) {
    return {
      overview: fallback || null,
      source: 'demo',
      rateLimited: Boolean(err.isRateLimit),
      error: err.message,
    };
  }
}

/**
 * Retrieve historical chart prices for a symbol and timeframe.
 */
export async function getHistoricalPrices(symbol, timeframe = '1M', stockHint = null) {
  const upper = (symbol || 'AAPL').toUpperCase();
  const base = stockHint || SAMPLE_STOCKS[upper] || { price: 150, changePercent: 1.0 };
  const { configured } = getApiConfigStatus();

  if (!configured) {
    return {
      series: generateHistoricalSeries(upper, base.price, base.changePercent, timeframe),
      source: 'demo',
      rateLimited: false,
      error: null,
    };
  }

  try {
    const isIntraday = timeframe === '1D';
    const isWeekly = timeframe === '1Y' || timeframe === 'ALL';
    const fn = isIntraday
      ? 'TIME_SERIES_INTRADAY'
      : isWeekly
        ? 'TIME_SERIES_WEEKLY'
        : 'TIME_SERIES_DAILY';

    const params = isIntraday
      ? { function: fn, symbol: upper, interval: '15min' }
      : { function: fn, symbol: upper };

    const payload = await fetchAlphaVantage(params);
    const seriesKey = Object.keys(payload).find((k) => k.startsWith('Time Series'));
    const rawSeries = seriesKey ? payload[seriesKey] : null;

    if (!rawSeries) {
      throw new Error('Historical time series unavailable.');
    }

    const limitMap = {
      '1D': 26,
      '1W': 7,
      '1M': 22,
      '3M': 65,
      '6M': 100,
      '1Y': 52,
      ALL: 120,
    };

    const entries = Object.entries(rawSeries)
      .slice(0, limitMap[timeframe] || 30)
      .reverse();

    const parsed = entries.map(([timestamp, bar]) => ({
      label: isIntraday ? timestamp.slice(11, 16) : timestamp.slice(5, 10),
      price: Number(Number(bar['4. close']).toFixed(2)),
      volume: Math.round(Number(bar['5. volume'] || 0) / 1e6),
    }));

    return { series: parsed, source: 'live', rateLimited: false, error: null };
  } catch (err) {
    return {
      series: generateHistoricalSeries(upper, base.price, base.changePercent, timeframe),
      source: 'demo',
      rateLimited: Boolean(err.isRateLimit),
      error: err.message,
    };
  }
}

/**
 * Retrieve complete stock bundle (quote + overview + historical series).
 */
export async function getStockBundle(symbol, timeframe = '1M') {
  const upper = (symbol || 'AAPL').toUpperCase();
  const [quoteRes, overviewRes] = await Promise.all([
    getGlobalQuote(upper).catch((err) => ({
      quote: SAMPLE_STOCKS[upper] || {
        ...makeLogoMeta(upper),
        symbol: upper,
        name: upper,
        shortName: upper,
        price: 100,
        changePercent: 0,
        changeAmount: 0,
        marketCap: '—',
        volume: '—',
        previousClose: 100,
        open: 100,
        dayHigh: 100,
        dayLow: 100,
        week52High: 120,
        week52Low: 80,
        peRatio: '—',
        industry: 'Public Equity',
        sector: 'Financial Markets',
        exchange: 'US',
        website: `https://finance.yahoo.com/quote/${upper}`,
        description: `Market profile for ${upper}. Connect a live API key to inspect full fundamentals.`,
        related: ['AAPL', 'MSFT', 'NVDA', 'GOOGL'],
        isDemo: true,
      },
      source: 'demo',
      rateLimited: Boolean(err.isRateLimit),
      error: err.message,
    })),
    getCompanyOverview(upper),
  ]);

  const combined = {
    ...(overviewRes.overview || {}),
    ...(quoteRes.quote || {}),
    // Prefer overview company metadata if available from live API
    name: overviewRes.overview?.name || quoteRes.quote?.name || upper,
    marketCap:
      overviewRes.overview?.marketCap && overviewRes.overview.marketCap !== '—'
        ? overviewRes.overview.marketCap
        : quoteRes.quote?.marketCap || '—',
    isDemo: quoteRes.source === 'demo' && overviewRes.source === 'demo',
  };

  const histRes = await getHistoricalPrices(upper, timeframe, combined);

  return {
    stock: combined,
    history: histRes.series,
    source: quoteRes.source === 'live' || overviewRes.source === 'live' ? 'live' : 'demo',
    rateLimited: quoteRes.rateLimited || overviewRes.rateLimited || histRes.rateLimited,
    error: quoteRes.error || overviewRes.error || histRes.error || null,
  };
}

/**
 * Retrieve the trending watchlist stocks list.
 */
export async function getTrendingStocks() {
  const fallbackList = TRENDING_SYMBOLS.map((sym) => SAMPLE_STOCKS[sym]);
  const { configured } = getApiConfigStatus();

  if (!configured) {
    return {
      stocks: fallbackList,
      source: 'demo',
      rateLimited: false,
      error: null,
    };
  }

  try {
    const results = await Promise.all(TRENDING_SYMBOLS.map((sym) => getGlobalQuote(sym)));
    const anyLive = results.some((r) => r.source === 'live');
    const anyRateLimited = results.some((r) => r.rateLimited);
    const firstError = results.find((r) => r.error)?.error || null;

    return {
      stocks: results.map((r) => r.quote),
      source: anyLive ? 'live' : 'demo',
      rateLimited: anyRateLimited,
      error: firstError,
    };
  } catch (err) {
    return {
      stocks: fallbackList,
      source: 'demo',
      rateLimited: Boolean(err.isRateLimit),
      error: err.message,
    };
  }
}

/**
 * Retrieve market news (Alpha Vantage NEWS_SENTIMENT if configured, otherwise curated sample news).
 */
export async function getMarketNews(category = 'All') {
  const filterByCategory = (items) =>
    category === 'All' ? items : items.filter((item) => item.category === category);

  const { configured } = getApiConfigStatus();
  if (!configured) {
    return {
      articles: filterByCategory(SAMPLE_NEWS),
      source: 'demo',
      rateLimited: false,
      error: null,
    };
  }

  try {
    const topicMap = {
      All: 'technology,financial_markets',
      Technology: 'technology',
      Banking: 'finance',
      'Global Markets': 'economy_macro',
      Cryptocurrency: 'blockchain',
    };
    const payload = await fetchAlphaVantage({
      function: 'NEWS_SENTIMENT',
      topics: topicMap[category] || 'financial_markets',
      limit: 12,
    });

    const feed = Array.isArray(payload.feed) ? payload.feed : [];
    if (!feed.length) {
      throw new Error('No live news items returned.');
    }

    const mapped = feed.slice(0, 9).map((item, idx) => ({
      id: `live-news-${idx}`,
      headline: item.title,
      company: item.source || 'Market Wire',
      category: category === 'All' ? 'Global Markets' : category,
      date: item.time_published
        ? `${item.time_published.slice(0, 4)}-${item.time_published.slice(4, 6)}-${item.time_published.slice(6, 8)}`
        : 'Today',
      readTime: 'Live Dispatch',
      description: item.summary || 'Financial market dispatch.',
      fullText: item.summary || '',
      url: item.url,
      isDemo: false,
    }));

    return {
      articles: mapped,
      source: 'live',
      rateLimited: false,
      error: null,
    };
  } catch (err) {
    return {
      articles: filterByCategory(SAMPLE_NEWS),
      source: 'demo',
      rateLimited: Boolean(err.isRateLimit),
      error: err.message,
    };
  }
}
