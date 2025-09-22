import { useEffect, useState } from "react";
import "./index.css";

export default function TrendingCoins() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    fetch("https://api.coingecko.com/api/v3/search/trending")
      .then((res) => res.json())
      .then((data) => {
        setCoins(data.coins.map((c) => c.item));
      });
  }, []);

  return (
    <div className="trending-container">
      <div className="trending-header">
        <h2>🔥 Trending Coins</h2>
        <a
          href="https://www.coingecko.com/en/highlights/trending-crypto"
          className="trending-more"
          target="_blank"
          rel="noreferrer"
        >
          more →
        </a>
      </div>

      <div className="trending-table-header">
        <span>Coin</span>
        <span>Rank</span>
      </div>

      {coins.map((coin) => (
        <a
          key={coin.id}
          href={`https://www.coingecko.com/en/coins/${coin.id}`}
          className="trending-row"
          target="_blank"
          rel="noreferrer"
        >
          <div className="coin-info">
            <img src={coin.small} alt={coin.name} />
            <span>{coin.name}</span>
          </div>
          <div className="coin-rank">#{coin.market_cap_rank}</div>
        </a>
      ))}
    </div>
  );
}
