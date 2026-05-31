import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import CryptoCard from "../components/CryptoCard";
import SearchBar from "../components/SearchBar";
import TrendingCoins from "../components/TrendingCoins";

import {
  fetchCoinsAsync,
  fetchTrendingAsync
} from "../redux/cryptoSlice";

function Home() {
  const dispatch = useDispatch();

  const {
    coins,
    trending,
    favorites,
    loading
  } = useSelector((state) => state.crypto);

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchCoinsAsync());
    dispatch(fetchTrendingAsync());
  }, [dispatch]);

  const filteredCoins = Array.isArray(coins)
    ? coins.filter((coin) =>
        (coin?.name || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="page">

      <h1>Crypto Market</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <TrendingCoins trending={trending} />

      {/* ⭐ FAVORITES (FIXED - NO BUG) */}
      <h2>⭐ Favorites</h2>

      {favorites.length === 0 ? (
        <p>No favorites yet</p>
      ) : (
        <div className="coins-grid">
          {favorites.map((coin) => (
            <div key={coin.id} className="coin-card">
              <h3>{coin.name}</h3>
              <p>${coin.current_price}</p>
            </div>
          ))}
        </div>
      )}

      {/* MAIN LIST */}
      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <div className="coins-grid">
          {filteredCoins.map((coin) => (
            <CryptoCard key={coin.id} coin={coin} />
          ))}
        </div>
      )}

    </div>
  );
}

export default Home;