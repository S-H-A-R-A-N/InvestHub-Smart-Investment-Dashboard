export const TIMEFRAMES = ['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL'];

export const MARKET_INDICES = [
  {
    id: 'sp500',
    name: 'S&P 500',
    region: 'US Large Cap',
    value: 6850.25,
    formattedValue: '6,850.25',
    changePercent: 0.94,
    changePoints: '+63.80',
    sparkline: [6765, 6782, 6774, 6798, 6812, 6806, 6829, 6841, 6850.25],
    isDemo: true,
  },
  {
    id: 'nasdaq',
    name: 'NASDAQ',
    region: 'US Tech Composite',
    value: 23450.8,
    formattedValue: '23,450.80',
    changePercent: 1.42,
    changePoints: '+328.45',
    sparkline: [23050, 23110, 23090, 23195, 23240, 23280, 23340, 23390, 23450.8],
    isDemo: true,
  },
  {
    id: 'dowjones',
    name: 'DOW JONES',
    region: 'US 30 Industrials',
    value: 47820.15,
    formattedValue: '47,820.15',
    changePercent: -0.28,
    changePoints: '-134.20',
    sparkline: [47980, 47940, 47965, 47910, 47890, 47875, 47840, 47835, 47820.15],
    isDemo: true,
  },
  {
    id: 'nifty50',
    name: 'NIFTY 50',
    region: 'NSE India Benchmark',
    value: 26150.75,
    formattedValue: '26,150.75',
    changePercent: 0.76,
    changePoints: '+197.30',
    sparkline: [25910, 25945, 25980, 25960, 26020, 26065, 26095, 26120, 26150.75],
    isDemo: true,
  },
];

export const TRENDING_SYMBOLS = ['AAPL', 'MSFT', 'NVDA', 'AMZN', 'TSLA', 'GOOGL'];

export const SAMPLE_STOCKS = {
  AAPL: {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    shortName: 'Apple',
    price: 245.5,
    changePercent: 2.45,
    changeAmount: 5.87,
    marketCap: '$3.6T',
    marketCapNumeric: 3.6e12,
    volume: '45.2M',
    previousClose: 239.63,
    open: 240.8,
    dayHigh: 246.4,
    dayLow: 239.95,
    week52High: 252.9,
    week52Low: 178.4,
    peRatio: '34.8',
    dividendYield: '0.44%',
    eps: '$7.05',
    beta: '1.19',
    industry: 'Consumer Electronics',
    sector: 'Technology',
    exchange: 'NASDAQ',
    website: 'https://www.apple.com',
    logoText: 'AP',
    logoBg: 'linear-gradient(135deg, #334155, #0f172a)',
    logoColor: '#F1F5F9',
    description:
      'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide, alongside a high-margin digital services and silicon ecosystem.',
    related: ['MSFT', 'NVDA', 'GOOGL', 'AMZN'],
    isDemo: true,
  },
  MSFT: {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    shortName: 'Microsoft',
    price: 520.2,
    changePercent: 1.8,
    changeAmount: 9.2,
    marketCap: '$3.9T',
    marketCapNumeric: 3.9e12,
    volume: '28.4M',
    previousClose: 511.0,
    open: 513.4,
    dayHigh: 522.1,
    dayLow: 512.0,
    week52High: 534.5,
    week52Low: 398.1,
    peRatio: '36.2',
    dividendYield: '0.68%',
    eps: '$14.37',
    beta: '0.91',
    industry: 'Software — Infrastructure',
    sector: 'Technology',
    exchange: 'NASDAQ',
    website: 'https://www.microsoft.com',
    logoText: 'MS',
    logoBg: 'linear-gradient(135deg, #0284c7, #1d4ed8)',
    logoColor: '#F8FAFC',
    description:
      'Microsoft Corporation develops cloud infrastructure (Azure), enterprise productivity suites, developer tools, and AI copilot platforms serving global commercial and consumer markets.',
    related: ['AAPL', 'GOOGL', 'NVDA', 'AMZN'],
    isDemo: true,
  },
  NVDA: {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    shortName: 'NVIDIA',
    price: 185.6,
    changePercent: 3.25,
    changeAmount: 5.84,
    marketCap: '$4.2T',
    marketCapNumeric: 4.2e12,
    volume: '62.8M',
    previousClose: 179.76,
    open: 181.2,
    dayHigh: 186.95,
    dayLow: 180.4,
    week52High: 191.4,
    week52Low: 102.3,
    peRatio: '46.5',
    dividendYield: '0.03%',
    eps: '$3.99',
    beta: '1.68',
    industry: 'Semiconductors',
    sector: 'Technology',
    exchange: 'NASDAQ',
    website: 'https://www.nvidia.com',
    logoText: 'NV',
    logoBg: 'linear-gradient(135deg, #16a34a, #065f46)',
    logoColor: '#ECFDF5',
    description:
      'NVIDIA Corporation pioneers accelerated computing GPUs, networking fabrics, and full-stack AI software platforms powering global hyperscale data centers and autonomous systems.',
    related: ['AMD', 'MSFT', 'AAPL', 'GOOGL'],
    isDemo: true,
  },
  AMZN: {
    symbol: 'AMZN',
    name: 'Amazon.com, Inc.',
    shortName: 'Amazon',
    price: 225.4,
    changePercent: -0.75,
    changeAmount: -1.7,
    marketCap: '$2.4T',
    marketCapNumeric: 2.4e12,
    volume: '37.1M',
    previousClose: 227.1,
    open: 226.8,
    dayHigh: 228.1,
    dayLow: 224.25,
    week52High: 242.0,
    week52Low: 166.5,
    peRatio: '39.4',
    dividendYield: '0.00%',
    eps: '$5.72',
    beta: '1.15',
    industry: 'Internet Retail & Cloud',
    sector: 'Consumer Cyclical',
    exchange: 'NASDAQ',
    website: 'https://www.aboutamazon.com',
    logoText: 'AM',
    logoBg: 'linear-gradient(135deg, #f59e0b, #b45309)',
    logoColor: '#FFFBEB',
    description:
      'Amazon.com, Inc. operates global e-commerce marketplaces, digital advertising, Prime media, and Amazon Web Services (AWS), the largest enterprise cloud infrastructure provider.',
    related: ['MSFT', 'GOOGL', 'AAPL', 'META'],
    isDemo: true,
  },
  TSLA: {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    shortName: 'Tesla',
    price: 350.8,
    changePercent: -1.25,
    changeAmount: -4.44,
    marketCap: '$1.1T',
    marketCapNumeric: 1.1e12,
    volume: '71.5M',
    previousClose: 355.24,
    open: 354.1,
    dayHigh: 357.8,
    dayLow: 348.2,
    week52High: 388.4,
    week52Low: 194.0,
    peRatio: '78.2',
    dividendYield: '0.00%',
    eps: '$4.49',
    beta: '2.04',
    industry: 'Auto Manufacturers',
    sector: 'Consumer Cyclical',
    exchange: 'NASDAQ',
    website: 'https://www.tesla.com',
    logoText: 'TS',
    logoBg: 'linear-gradient(135deg, #e11d48, #881337)',
    logoColor: '#FFF1F2',
    description:
      'Tesla, Inc. designs, manufactures, and sells electric vehicles, grid-scale energy storage systems, solar generation products, and autonomous driving AI software.',
    related: ['NVDA', 'AMZN', 'AAPL', 'AMD'],
    isDemo: true,
  },
  GOOGL: {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    shortName: 'Google',
    price: 195.3,
    changePercent: 1.55,
    changeAmount: 2.98,
    marketCap: '$2.3T',
    marketCapNumeric: 2.3e12,
    volume: '25.9M',
    previousClose: 192.32,
    open: 193.0,
    dayHigh: 196.4,
    dayLow: 192.1,
    week52High: 204.2,
    week52Low: 148.9,
    peRatio: '24.6',
    dividendYield: '0.41%',
    eps: '$7.94',
    beta: '1.05',
    industry: 'Internet Content & Information',
    sector: 'Communication Services',
    exchange: 'NASDAQ',
    website: 'https://abc.xyz',
    logoText: 'GO',
    logoBg: 'linear-gradient(135deg, #10b981, #0284c7)',
    logoColor: '#F8FAFC',
    description:
      'Alphabet Inc. offers search, YouTube, Android, Google Cloud, and frontier AI research across DeepMind and enterprise cloud ecosystems globally.',
    related: ['MSFT', 'META', 'AMZN', 'AAPL'],
    isDemo: true,
  },
  META: {
    symbol: 'META',
    name: 'Meta Platforms, Inc.',
    shortName: 'Meta',
    price: 618.45,
    changePercent: 1.12,
    changeAmount: 6.85,
    marketCap: '$1.56T',
    marketCapNumeric: 1.56e12,
    volume: '14.8M',
    previousClose: 611.6,
    open: 612.8,
    dayHigh: 621.0,
    dayLow: 610.4,
    week52High: 638.0,
    week52Low: 442.0,
    peRatio: '27.9',
    dividendYield: '0.32%',
    eps: '$22.16',
    beta: '1.22',
    industry: 'Interactive Media',
    sector: 'Communication Services',
    exchange: 'NASDAQ',
    website: 'https://about.meta.com',
    logoText: 'MT',
    logoBg: 'linear-gradient(135deg, #2563eb, #4f46e5)',
    logoColor: '#EFF6FF',
    description:
      'Meta Platforms builds social connectivity apps, AI-driven ad monetization engines, open-weight foundation models, and spatial computing hardware.',
    related: ['GOOGL', 'AMZN', 'AAPL', 'MSFT'],
    isDemo: true,
  },
  AMD: {
    symbol: 'AMD',
    name: 'Advanced Micro Devices, Inc.',
    shortName: 'AMD',
    price: 164.2,
    changePercent: 2.08,
    changeAmount: 3.35,
    marketCap: '$266B',
    marketCapNumeric: 2.66e11,
    volume: '39.4M',
    previousClose: 160.85,
    open: 161.5,
    dayHigh: 165.4,
    dayLow: 160.2,
    week52High: 211.0,
    week52Low: 128.4,
    peRatio: '41.3',
    dividendYield: '0.00%',
    eps: '$3.98',
    beta: '1.71',
    industry: 'Semiconductors',
    sector: 'Technology',
    exchange: 'NASDAQ',
    website: 'https://www.amd.com',
    logoText: 'AD',
    logoBg: 'linear-gradient(135deg, #0d9488, #115e59)',
    logoColor: '#F0FDFA',
    description:
      'AMD develops high-performance server CPUs, Instinct data-center AI accelerators, adaptive FPGAs, and client computing processors.',
    related: ['NVDA', 'AAPL', 'MSFT', 'TSLA'],
    isDemo: true,
  },
  JPM: {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    shortName: 'JPMorgan',
    price: 258.9,
    changePercent: 0.64,
    changeAmount: 1.65,
    marketCap: '$734B',
    marketCapNumeric: 7.34e11,
    volume: '8.9M',
    previousClose: 257.25,
    open: 257.6,
    dayHigh: 260.1,
    dayLow: 256.8,
    week52High: 268.4,
    week52Low: 184.2,
    peRatio: '13.8',
    dividendYield: '2.04%',
    eps: '$18.76',
    beta: '1.08',
    industry: 'Banks — Diversified',
    sector: 'Financial Services',
    exchange: 'NYSE',
    website: 'https://www.jpmorganchase.com',
    logoText: 'JP',
    logoBg: 'linear-gradient(135deg, #475569, #1e293b)',
    logoColor: '#F8FAFC',
    description:
      'JPMorgan Chase & Co. is a premier global financial services firm providing investment banking, institutional asset management, treasury services, and consumer banking.',
    related: ['V', 'MSFT', 'AAPL', 'AMZN'],
    isDemo: true,
  },
  V: {
    symbol: 'V',
    name: 'Visa Inc.',
    shortName: 'Visa',
    price: 326.4,
    changePercent: -0.31,
    changeAmount: -1.01,
    marketCap: '$645B',
    marketCapNumeric: 6.45e11,
    volume: '6.4M',
    previousClose: 327.41,
    open: 327.1,
    dayHigh: 328.9,
    dayLow: 325.2,
    week52High: 334.8,
    week52Low: 252.7,
    peRatio: '31.4',
    dividendYield: '0.73%',
    eps: '$10.39',
    beta: '0.94',
    industry: 'Credit & Payment Networks',
    sector: 'Financial Services',
    exchange: 'NYSE',
    website: 'https://www.visa.com',
    logoText: 'VS',
    logoBg: 'linear-gradient(135deg, #1d4ed8, #1e3a8a)',
    logoColor: '#EFF6FF',
    description:
      'Visa Inc. operates the world’s largest retail electronic payments network, facilitating secure digital commerce across more than 200 countries and territories.',
    related: ['JPM', 'AAPL', 'AMZN', 'MSFT'],
    isDemo: true,
  },
};

export const SAMPLE_NEWS = [
  {
    id: 'news-1',
    headline: 'Apple Accelerates On-Device AI Silicon Roadmap Across Flagship Ecosystem',
    company: 'Apple Inc. (AAPL)',
    category: 'Technology',
    date: 'Dec 02, 2026',
    readTime: '3 min read',
    description:
      'Institutional analysts raised target multiples following stronger-than-expected enterprise adoption and services margin expansion.',
    fullText:
      'Apple Inc. outlined its next-generation neural processing architecture designed to run complex inference workloads directly on consumer and enterprise devices. Equity desks at major wealth managers highlighted resilient services growth, expanding active installed base metrics, and continued share buyback discipline supporting long-term valuation.',
    isDemo: true,
  },
  {
    id: 'news-2',
    headline: 'Global Sovereign Yields Steady Ahead of Central Bank Policy Minutes',
    company: 'Global Equity Desk',
    category: 'Global Markets',
    date: 'Dec 02, 2026',
    readTime: '4 min read',
    description:
      'Benchmark S&P 500 and NIFTY 50 indices climbed in synchronized sessions as inflation expectations moderated across major G20 economies.',
    fullText:
      'Cross-asset strategists noted calmer volatility across US Treasuries and Asian equity benchmarks. Improved manufacturing PMI prints and steady capital expenditure across industrials and cloud infrastructure helped lift risk appetite into year-end portfolio rebalancing.',
    isDemo: true,
  },
  {
    id: 'news-3',
    headline: 'Major Investment Banks Expand Institutional Wealth & Treasury Platforms',
    company: 'JPMorgan Chase (JPM)',
    category: 'Banking',
    date: 'Dec 01, 2026',
    readTime: '3 min read',
    description:
      'Tier-1 US banks reported robust net interest margin stability and rising fee revenue from private wealth advisory mandates.',
    fullText:
      'Private wealth divisions across Wall Street continue to capture net new client assets as high-net-worth investors shift from cash equivalents into diversified fixed income and quality equity sleeves.',
    isDemo: true,
  },
  {
    id: 'news-4',
    headline: 'NVIDIA Next-Gen Data Center Clusters Drive Record Hyperscaler Demand',
    company: 'NVIDIA Corp. (NVDA)',
    category: 'Technology',
    date: 'Dec 01, 2026',
    readTime: '5 min read',
    description:
      'Cloud service providers increased multi-quarter rack-scale orders as inference workloads scale across financial and enterprise verticals.',
    fullText:
      'Supply-chain checks confirm sustained backlog visibility for liquid-cooled accelerator racks. Analysts cite high software ecosystem stickiness and networking attach rates as durable competitive moats.',
    isDemo: true,
  },
  {
    id: 'news-5',
    headline: 'Institutional Spot Custody Inflows Strengthen Digital Asset Liquidity',
    company: 'Apex Digital Research',
    category: 'Cryptocurrency',
    date: 'Nov 30, 2026',
    readTime: '4 min read',
    description:
      'Regulated custody desks and tokenized treasury pilots gained traction among asset allocators seeking programmable settlement rails.',
    fullText:
      'Institutional participation in regulated digital asset products maintained steady weekly net inflows, while payment networks explored instant cross-border liquidity settlement using permissioned stablecoin rails.',
    isDemo: true,
  },
  {
    id: 'news-6',
    headline: 'European & Asian Banking Indices Outperform on Credit Quality Resilience',
    company: 'Global Financial Watch',
    category: 'Banking',
    date: 'Nov 29, 2026',
    readTime: '3 min read',
    description:
      'Lower-than-projected credit loss provisions and disciplined capital ratios boosted bank dividend outlook heading into Q1.',
    fullText:
      'Regional lenders across Europe and India posted healthy loan book growth backed by corporate capex demand and conservative underwriting standards.',
    isDemo: true,
  },
];

export const INITIAL_PORTFOLIO = [
  { symbol: 'AAPL', shares: 45, avgCost: 198.4 },
  { symbol: 'MSFT', shares: 22, avgCost: 445.0 },
  { symbol: 'NVDA', shares: 95, avgCost: 132.5 },
  { symbol: 'GOOGL', shares: 50, avgCost: 168.2 },
  { symbol: 'AMZN', shares: 30, avgCost: 208.0 },
];

/**
 * Generates deterministic, realistic historical price series for a stock and timeframe.
 * Ensures the final point matches the stock's current price cleanly.
 */
export function generateHistoricalSeries(symbol, currentPrice, changePercent = 1.5, timeframe = '1M') {
  const configMap = {
    '1D': { points: 26, volatility: 0.0035, driftBias: changePercent >= 0 ? 0.008 : -0.008 },
    '1W': { points: 28, volatility: 0.008, driftBias: changePercent >= 0 ? 0.022 : -0.015 },
    '1M': { points: 30, volatility: 0.014, driftBias: 0.045 },
    '3M': { points: 36, volatility: 0.02, driftBias: 0.085 },
    '6M': { points: 40, volatility: 0.026, driftBias: 0.14 },
    '1Y': { points: 52, volatility: 0.032, driftBias: 0.24 },
    ALL: { points: 60, volatility: 0.045, driftBias: 0.52 },
  };

  const cfg = configMap[timeframe] || configMap['1M'];
  const seedBase = symbol
    .split('')
    .reduce((acc, ch, idx) => acc + ch.charCodeAt(0) * (idx + 3), 17);

  const rawPoints = [];
  let val = 100;
  for (let i = 0; i < cfg.points; i += 1) {
    const wave =
      Math.sin((i + seedBase) * 0.65) * cfg.volatility +
      Math.cos((i * 1.35 + seedBase) * 0.4) * (cfg.volatility * 0.6);
    const trendStep = cfg.driftBias / cfg.points;
    val = Math.max(10, val * (1 + trendStep + wave));
    rawPoints.push(val);
  }

  const lastRaw = rawPoints[rawPoints.length - 1] || 100;
  const scale = currentPrice / lastRaw;
  const now = new Date('2026-12-02T16:00:00');

  return rawPoints.map((raw, idx) => {
    const isLast = idx === rawPoints.length - 1;
    const price = isLast ? currentPrice : Number((raw * scale).toFixed(2));
    const offsetSteps = rawPoints.length - 1 - idx;

    let label = '';
    if (timeframe === '1D') {
      const minutesBack = offsetSteps * 15;
      const dt = new Date(now.getTime() - minutesBack * 60000);
      label = dt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    } else if (timeframe === '1W') {
      const hoursBack = offsetSteps * 6;
      const dt = new Date(now.getTime() - hoursBack * 3600000);
      label = dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } else if (timeframe === '1M' || timeframe === '3M') {
      const daysBack = offsetSteps * (timeframe === '1M' ? 1 : 3);
      const dt = new Date(now.getTime() - daysBack * 86400000);
      label = dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } else {
      const daysBack = offsetSteps * (timeframe === '6M' ? 4 : timeframe === '1Y' ? 7 : 30);
      const dt = new Date(now.getTime() - daysBack * 86400000);
      label = dt.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    }

    return {
      label,
      price,
      volume: Math.round(18 + Math.abs(Math.sin(idx + seedBase)) * 38),
    };
  });
}
