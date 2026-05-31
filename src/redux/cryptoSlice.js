import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://api.coingecko.com/api/v3";

export const fetchCoinsAsync = createAsyncThunk(
  "crypto/fetchCoins",
  async () => {
    const res = await axios.get(`${BASE_URL}/coins/markets`, {
      params: {
        vs_currency: "usd",
        order: "market_cap_desc",
        per_page: 20,
        page: 1,
      },
    });
    return res.data;
  }
);

export const fetchTrendingAsync = createAsyncThunk(
  "crypto/fetchTrending",
  async () => {
    const res = await axios.get(`${BASE_URL}/search/trending`);
    return res.data.coins;
  }
);

const cryptoSlice = createSlice({
  name: "crypto",
  initialState: {
    coins: [],
    trending: [],
    favorites: [],
    loading: false,
  },

  reducers: {
    toggleFavorite: (state, action) => {
      const coin = action.payload;

      const exists = state.favorites.find(
        (c) => c.id === coin.id
      );

      if (exists) {
        state.favorites = state.favorites.filter(
          (c) => c.id !== coin.id
        );
      } else {
        state.favorites.push(coin);
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCoinsAsync.fulfilled, (state, action) => {
        state.coins = action.payload;
      })
      .addCase(fetchTrendingAsync.fulfilled, (state, action) => {
        state.trending = action.payload;
      });
  },
});

export const { toggleFavorite } = cryptoSlice.actions;
export default cryptoSlice.reducer;