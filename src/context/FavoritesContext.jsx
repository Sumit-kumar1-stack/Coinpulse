import { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add favorite
  const addFavorite = (coin) => {
    setFavorites((prev) => {
      if (prev.includes(coin)) return prev;
      return [...prev, coin];
    });
  };

  // Remove favorite
  const removeFavorite = (coin) => {
    setFavorites((prev) => prev.filter((c) => c !== coin));
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};