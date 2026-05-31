import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

import ThemeProvider from "./context/ThemeProvider";
import { FavoritesProvider } from "./context/FavoritesContext";

import { Provider } from "react-redux";
import store from "./redux/store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);