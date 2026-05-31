import "./TrendingCoins.css";

function TrendingCoins({ trending = [] }) {

  return (
    <div className="trending-section">

      <h2>🔥 Trending Coins</h2>

      <div className="trending-list">

        {trending.map((coin, index) => {

          const item = coin?.item;

          if (!item) return null;

          return (

            <div
              key={item.id || index}
              className="trending-card"
            >

              {item.small && (
                <img
                  src={item.small}
                  alt={item.name}
                />
              )}

              <h3>
                {item.name}
              </h3>

              <p>
                Rank: {item.market_cap_rank || "N/A"}
              </p>

            </div>

          );
        })}

      </div>

    </div>
  );
}

export default TrendingCoins;