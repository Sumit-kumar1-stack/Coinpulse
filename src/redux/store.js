import { configureStore } from "@reduxjs/toolkit";
import portfolioReducer from "./portfolioSlice";
import cryptoReducer from "./cryptoSlice";

const store = configureStore({
  reducer: {
    portfolio: portfolioReducer,
    crypto: cryptoReducer,
  },
});

export default store;