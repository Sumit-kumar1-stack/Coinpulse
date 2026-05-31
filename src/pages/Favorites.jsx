import { useSelector } from "react-redux";
import CryptoCard from "../components/CryptoCard";

function Favorites() {
  const favorites = useSelector(
    (state) => state.crypto.favorites
  );

  return (
    <div className="page">
      <h1>Favorites</h1>

      {favorites.length === 0 ? (
        <h2>No favorite coins yet</h2>
      ) : (
        favorites.map((coin) => (
          <CryptoCard key={coin.id} coin={coin} />
        ))
      )}
    </div>
  );
}

export default Favorites;