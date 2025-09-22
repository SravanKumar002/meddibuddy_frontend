import React, { useEffect, useState } from "react";
import "./index.css";

const CryptoDashboard = () => {
  const [globalData, setGlobalData] = useState(null);
  const [trending, setTrending] = useState([]);
  const [gainers, setGainers] = useState([]);

  useEffect(() => {
    // Fetch Global Market Data
    fetch(
      "https://api.coingecko.com/api/v3/global?x_cg_demo_api_key=CG-N4EoHXoTHac5LWP5JxxYa2Wh"
    )
      .then((res) => res.json())
      .then((data) => setGlobalData(data.data));

    // Fetch Trending Coins
    fetch(
      "https://api.coingecko.com/api/v3/search/trending?x_cg_demo_api_key=CG-N4EoHXoTHac5LWP5JxxYa2Wh"
    )
      .then((res) => res.json())
      .then((data) => setTrending(data.coins));

    // Fetch Top Gainers
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h&x_cg_demo_api_key=CG-N4EoHXoTHac5LWP5JxxYa2Wh"
    )
      .then((res) => res.json())
      .then((data) => {
        const sorted = [...data].sort(
          (a, b) =>
            b.price_change_percentage_24h - a.price_change_percentage_24h
        );
        setGainers(sorted.slice(0, 3)); // top 3
      });
  }, []);

  const formatNumber = (num) =>
    num
      ? `$${num.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
      : "-";

  return (
    <div className="dashboard-grid">
      <div>
        {/* Market Cap */}
        <div className="card">
          <div className="card-content">
            <div>
              <div className="card-title">
                {globalData
                  ? formatNumber(globalData.total_market_cap.usd)
                  : "..."}
              </div>
              <div className="card-sub">
                Market Cap{" "}
                <span
                  className={
                    globalData?.market_cap_change_percentage_24h_usd >= 0
                      ? "up"
                      : "down"
                  }
                >
                  {globalData
                    ? `${globalData.market_cap_change_percentage_24h_usd.toFixed(
                        2
                      )}%`
                    : ""}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trading Volume */}
        <div className="card">
          <div className="card-content">
            <div>
              <div className="card-title">
                {globalData ? formatNumber(globalData.total_volume.usd) : "..."}
              </div>
              <div className="card-sub">24h Trading Volume</div>
            </div>
          </div>
        </div>
      </div>
      {/* Trending Section */}
      <div className="section">
        <div className="section-header">
          <h3>🔥 Trending</h3>
          <a href="/en/highlights/trending-crypto" className="view-more">
            View more →
          </a>
        </div>
        {trending.slice(0, 3).map((coin) => (
          <div className="coin" key={coin.item.id}>
            <div className="coin-info">
              <img src={coin.item.small} alt={coin.item.name} />
              <span>{coin.item.name}</span>
            </div>
            <div className="coin-price">{coin.item.symbol.toUpperCase()}</div>
          </div>
        ))}
      </div>

      {/* Top Gainers */}
      <div className="section">
        <div className="section-header">
          <h3>🚀 Top Gainers</h3>
          <a href="/en/crypto-gainers-losers" className="view-more">
            View more →
          </a>
        </div>
        {gainers.map((coin) => (
          <div className="coin" key={coin.id}>
            <div className="coin-info">
              <img src={coin.image} alt={coin.name} />
              <span>{coin.name}</span>
            </div>
            <div className="coin-price">
              ${coin.current_price}{" "}
              <span className="up">
                ▲ {coin.price_change_percentage_24h.toFixed(2)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CryptoDashboard;
