import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/cryptoSlice";

function CryptoCard({ coin }) {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.crypto.favorites
  );

  const isFavorite = favorites.some(
    (c) => c.id === coin.id
  );

  return (
    <div className="coin-card">

      <h3>{coin.name}</h3>
      <p>${coin.current_price}</p>

      <button
        onClick={() => dispatch(toggleFavorite(coin))}
        style={{
          background: isFavorite ? "gold" : "#222",
          color: isFavorite ? "#000" : "#fff",
          padding: "8px",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
        }}
      >
        {isFavorite ? "★ Remove" : "☆ Favorite"}
      </button>

    </div>
  );
}

export default CryptoCard;