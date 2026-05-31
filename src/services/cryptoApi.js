import axios from "axios";

const BASE_URL = "https://api.coingecko.com/api/v3";


// =========================
// 📊 COINS LIST
// =========================
export const fetchCoins = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}/coins/markets`,
      {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 100,
          page: 1,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log("Error fetching coins:", error);
    return [];
  }
};


// =========================
// 🪙 COIN DETAILS
// =========================
export const fetchCoinDetails = async (id) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/coins/${id}`
    );

    return response.data;
  } catch (error) {
    console.log("Error fetching coin details:", error);
    return null;
  }
};


// =========================
// 📈 7 DAY HISTORY
// =========================
export const fetchCoinHistory = async (id) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/coins/${id}/market_chart`,
      {
        params: {
          vs_currency: "usd",
          days: 7,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log("Error fetching chart data:", error);
    return null;
  }
};


// =========================
// 💰 SIMPLE PRICE (REAL-TIME)
// =========================
export const fetchCoinPrice = async (ids) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/simple/price`,
      {
        params: {
          ids: Array.isArray(ids) ? ids.join(",") : ids,
          vs_currencies: "usd",
          include_24hr_change: true,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log("Error fetching prices:", error);
    return {};
  }
};


// =========================
// 📊 90 DAY HISTORY (FOR TRENDS)
// =========================
export const fetchHistorical = async (id, days = 90) => {
  try {
    const res = await axios.get(
      `${BASE_URL}/coins/${id}/market_chart`,
      {
        params: {
          vs_currency: "usd",
          days,
        },
      }
    );

    return res.data.prices; // [timestamp, price]
  } catch (err) {
    console.log("History error:", err);
    return [];
  }
};


// =========================
// 🔥 TRENDING COINS
// =========================
export const fetchTrendingCoins = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}/search/trending`
    );

    return response.data.coins;
  } catch (error) {
    console.log("Error fetching trending coins:", error);
    return [];
  }
};