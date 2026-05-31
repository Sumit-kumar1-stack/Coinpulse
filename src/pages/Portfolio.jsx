import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchCoinPrice } from "../services/cryptoApi";
import PortfolioChart from "../components/PortfolioChart";
import TrendPredictor from "../components/TrendPredictor";

import {
  addHolding,
  setHoldings,
} from "../redux/portfolioSlice";

import "./Portfolio.css";

function Portfolio() {
  const [symbol, setSymbol] = useState("");
  const [amount, setAmount] = useState("");

  const dispatch = useDispatch();

  const holdings = useSelector(
    (state) => state.portfolio.holdings
  );

  // Load portfolio from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("portfolio");

    if (saved) {
      dispatch(setHoldings(JSON.parse(saved)));
    }
  }, [dispatch]);

  // Save portfolio to localStorage
  useEffect(() => {
    localStorage.setItem(
      "portfolio",
      JSON.stringify(holdings)
    );
  }, [holdings]);

  // Live price updates every 10 seconds
  useEffect(() => {
    const updatePrices = async () => {
      const saved =
        JSON.parse(
          localStorage.getItem("portfolio")
        ) || [];

      if (!saved.length) return;

      const ids = saved.map(
        (holding) => holding.symbol
      );

      const prices = await fetchCoinPrice(ids);

      const updated = saved.map((item) => ({
        ...item,
        price:
          prices[item.symbol]?.usd || 0,
        change:
          prices[item.symbol]
            ?.usd_24h_change || 0,
        value:
          item.amount *
          (prices[item.symbol]?.usd || 0),
      }));

      dispatch(setHoldings(updated));
    };

    updatePrices();

    const interval = setInterval(
      updatePrices,
      10000
    );

    return () => clearInterval(interval);
  }, [dispatch]);

  // Add asset
  const handleAddHolding = async () => {
    if (!symbol || !amount) return;

    const prices = await fetchCoinPrice([
      symbol,
    ]);

    const price =
      prices[symbol]?.usd || 0;

    const newItem = {
      id: Date.now(),
      symbol,
      amount: Number(amount),
      price,
      change: 0,
      value: Number(amount) * price,
    };

    dispatch(addHolding(newItem));

    setSymbol("");
    setAmount("");
  };

  const totalValue = holdings.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const topHolding = holdings.reduce(
    (max, item) =>
      item.value > (max?.value || 0)
        ? item
        : max,
    null
  );

  return (
    <div className="portfolio-container">
      <h1 className="title">
        ⚡ Live Portfolio Dashboard
      </h1>

      {/* Controls */}
      <div className="controls">
        <select
          value={symbol}
          onChange={(e) =>
            setSymbol(e.target.value)
          }
        >
          <option value="">
            Select Coin
          </option>
          <option value="bitcoin">
            Bitcoin
          </option>
          <option value="ethereum">
            Ethereum
          </option>
          <option value="solana">
            Solana
          </option>
          <option value="dogecoin">
            Dogecoin
          </option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <button
          onClick={handleAddHolding}
        >
          Add Asset
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Value</h3>
          <h2>
            ${totalValue.toFixed(2)}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Top Holding</h3>
          <h2>
            {topHolding?.symbol || "-"}
          </h2>
        </div>

        <div className="stat-card">
          <h3>Assets</h3>
          <h2>{holdings.length}</h2>
        </div>
      </div>

      {/* Forecast */}
      <div className="chart-section">
        <h2>
          📈 AI Growth Forecast
        </h2>

        <div className="timeline-bar">
          <div className="step">
            <p>1D</p>
            <span>+2.1%</span>
          </div>

          <div className="line"></div>

          <div className="step">
            <p>7D</p>
            <span>+5.8%</span>
          </div>

          <div className="line"></div>

          <div className="step">
            <p>30D</p>
            <span>+18.4%</span>
          </div>
        </div>
      </div>

      {/* Trend Predictor */}
      <div className="chart-section">
        <TrendPredictor coinId="bitcoin" />
      </div>

      {/* Portfolio Chart */}
      {holdings.length > 0 && (
        <div className="chart-section">
          <PortfolioChart
            holdings={holdings}
          />
        </div>
      )}

      {/* Holdings */}
      <div className="holdings-grid">
        {holdings.length === 0 ? (
          <h3>No assets added yet</h3>
        ) : (
          holdings.map((item) => (
            <div
              className="holding-card"
              key={item.id}
            >
              <h3>{item.symbol}</h3>

              <p>
                Amount: {item.amount}
              </p>

              <p>
                Price: $
                {item.price?.toFixed(2)}
              </p>

              <p
                style={{
                  color:
                    item.change >= 0
                      ? "#22c55e"
                      : "#ef4444",
                }}
              >
                24h:{" "}
                {item.change?.toFixed(2)}
                %
              </p>

              <p className="value-highlight">
                $
                {item.value.toFixed(2)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Portfolio;