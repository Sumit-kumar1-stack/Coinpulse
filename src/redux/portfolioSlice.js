import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  holdings: []
};

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {

    addHolding: (state, action) => {
      state.holdings.push(action.payload);
    },

    removeHolding: (state, action) => {
      state.holdings =
        state.holdings.filter(
          (_, index) => index !== action.payload
        );
    },

    setHoldings: (state, action) => {
      state.holdings = action.payload;
    }

  }
});

export const {
  addHolding,
  removeHolding,
  setHoldings
} = portfolioSlice.actions;

export default portfolioSlice.reducer;