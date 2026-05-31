import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  fetchCoinDetails,
  fetchCoinHistory
} from "../services/CryptoApi";

import PriceChart from "../components/PriceChart";

function CoinDetails() {
  const { id } = useParams();

  const [coin, setCoin] = useState(null);
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        setError(null);

        const coinData = await fetchCoinDetails(id);
        const historyData = await fetchCoinHistory(id);

        setCoin(coinData);
        setHistory(historyData);
      } catch (err) {
        setError("Failed to load coin data");
      } finally {
        setLoading(false);
      }
    };

    if (id) getData();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  if (!coin) return <h2>Coin not found</h2>;

  return (
    <div className="page">

      <img
        src={coin?.image?.large}
        alt={coin?.name}
        width="100"
      />

      <h1>{coin?.name}</h1>

      <p>
        Symbol: {coin?.symbol?.toUpperCase()}
      </p>

      <p>
        Current Price: $
        {coin?.market_data?.current_price?.usd}
      </p>

      <p>
        Market Cap: $
        {coin?.market_data?.market_cap?.usd}
      </p>

      <p>
        Rank: {coin?.market_cap_rank}
      </p>

      {/* CHART */}
      {history && (
        <PriceChart history={history} />
      )}

    </div>
  );
}

export default CoinDetails;