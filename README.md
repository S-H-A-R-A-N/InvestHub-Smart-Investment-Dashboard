# InvestHub – Smart Investment Dashboard

**InvestHub** is a modern, responsive FinTech stock market dashboard designed for **Apex Wealth Management**. Inspired by platforms like Bloomberg Terminal and TradingView, it enables investors to search global equities, monitor market indices, analyze interactive price charts, manage a persistent watchlist, and follow market news.

---

## Key Features

- **Market Overview Benchmarks:** Track key indices (**S&P 500**, **NASDAQ**, **DOW JONES**, **NIFTY 50**) with daily change indicators and mini trend sparklines.
- **Featured Stock & Interactive Charts:** Inspect **Apple Inc. (AAPL)** and other equities with multi-timeframe Recharts area graphs (`1D`, `1W`, `1M`, `3M`, `6M`, `1Y`, `ALL`), volume metrics, and simulated Buy/Sell demo order tickets.
- **Global Search with Autocomplete:** Search stocks by company name or ticker symbol from the top navigation bar with live suggestions and keyboard support.
- **Top Trending Stocks & Explore Screener:** Filter equities, sort by price or daily percentage change, star tickers to your watchlist, and explore stocks by sector.
- **Individual Stock Details:** Dedicated equity breakdown featuring **Company Overview**, **Financial Statistics**, **Price Performance** range bars (Day & 52-Week), historical charts, and clickable **Related Stocks**.
- **Persistent Watchlist (`localStorage`):** Add, remove, and monitor tracked stocks across sessions.
- **Portfolio & Market News:** Sample wealth portfolio breakdown alongside categorized financial news (`Technology`, `Banking`, `Global Markets`, `Cryptocurrency`) with an article reader modal.
- **Alpha Vantage REST API Integration + Demo Fallback:** Supports live quotes, symbol search, company overviews, historical series, and news sentiment via environment variables, with automatic caching, rate-limit handling, and clearly labeled **Demo Data** fallback when no API key is configured.

---

## Tech Stack

- **Frontend:** React 18, Vite, JavaScript (ES Modules)
- **Charts & Visualization:** Recharts
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Styling:** Custom Dark FinTech CSS (`Inter` typography, responsive layout, skeleton loaders, toast notifications)
- **Market Data API:** Alpha Vantage REST API

---

## Project Structure

```text
investhub/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── MarketNews.jsx
│   │   ├── MarketOverview.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StockCard.jsx
│   │   ├── StockChart.jsx
│   │   ├── StockTable.jsx
│   │   ├── ToastContainer.jsx
│   │   ├── TradeModal.jsx
│   │   └── Watchlist.jsx
│   ├── data/
│   │   └── mockData.js
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── ExplorePage.jsx
│   │   ├── MarketNewsPage.jsx
│   │   ├── PortfolioPage.jsx
│   │   ├── SettingsPage.jsx
│   │   ├── StockDetails.jsx
│   │   └── WatchlistPage.jsx
│   ├── services/
│   │   └── stockApi.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### 1. Install Dependencies
```bash
cd investhub
npm install
```

### 2. Configure Environment Variables (Optional)
By default, InvestHub runs smoothly in **Demo Data** mode. To enable live Alpha Vantage data, copy `.env.example` to `.env`:

```env
VITE_ALPHA_VANTAGE_API_KEY=your_api_key_here
# Or route requests through a backend proxy in production:
VITE_API_PROXY_URL=
```

### 3. Run the Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

---

## Security Note
API credentials are never hardcoded in source files. Configure `VITE_ALPHA_VANTAGE_API_KEY` locally or route requests through a secure server-side proxy via `VITE_API_PROXY_URL` for public deployments.
