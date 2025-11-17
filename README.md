# Weekly $50 Investment App

This web app recommends a stock every week and simulates investing $50 every Monday into dividend + growth stocks over 5 years.

## Setup

1. Get an Apify API token from [Apify Yahoo Finance API](https://apify.com).  
2. Replace `API_TOKEN` in `script.js` with your token.  
3. Update `TICKERS` to your preferred dividend + growth stocks.  
4. Upload the files to a GitHub repository.  
5. Enable **GitHub Pages** (serve from `main` branch).  
6. Open in Safari → Share → Add to Home Screen.

## Notes

- Investment history is tracked in `data/investments.json`.  
- 5-year projection assumes 8% annual return, compounded weekly.  
- Live Yahoo Finance data requires the Apify API and may incur limits/costs.
