const TICKERS = ["AAPL", "MSFT", "VZ", "T"];
const INVEST_AMOUNT = 50;
const WEEKS_IN_YEAR = 52;
const YEARS = 5;
const API_BASE = "https://api.apify.com/v2/acts/pintostudio~yahoo-finance/run-sync-task";
const API_TOKEN = "YOUR_APIFY_TOKEN_HERE";

async function fetchStockInfo(ticker) {
  const input = {
    tickers: [ticker],
    interval: "1d",
    period: "1y",
    proxy: { useApifyProxy: true }
  };

  const response = await fetch(`${API_BASE}?token=${API_TOKEN}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  const json = await response.json();
  return json;
}

async function loadHistory() {
  const resp = await fetch("data/investments.json");
  return await resp.json();
}

(async function main() {
  const history = await loadHistory();

  const thisMonday = new Date();
  thisMonday.setDate(thisMonday.getDate() - ((thisMonday.getDay() + 6) % 7));

  const weekIndex = history.length % TICKERS.length;
  const ticker = TICKERS[weekIndex];

  document.getElementById("stock").innerText = ticker;
  document.getElementById("reason").innerText = "Rotating among dividend-growth picks.";

  try {
    const stockInfo = await fetchStockInfo(ticker);
    console.log("Stock info for", ticker, stockInfo);
  } catch (err) {
    console.error("Error fetching stock info", err);
  }

  history.push({
    weekStart: thisMonday.toISOString().substring(0, 10),
    ticker,
    amount: INVEST_AMOUNT
  });

  const historyList = document.getElementById("history-list");
  history.forEach((entry) => {
    const li = document.createElement("li");
    li.innerText = `${entry.weekStart}: Invested $${entry.amount} into ${entry.ticker}`;
    historyList.appendChild(li);
  });

  const weeklyRate = Math.pow(1 + 0.08, 1 / WEEKS_IN_YEAR) - 1;
  let total = 0;
  for (let i = 0; i < WEEKS_IN_YEAR * YEARS; i++) {
    total = (total + INVEST_AMOUNT) * (1 + weeklyRate);
  }

  document.getElementById("projected-return").innerText =
    `If you invest $${INVEST_AMOUNT}/week for ${YEARS} years at 8% annual return, you'd have about $${total.toFixed(2)}.`;
})();