import React, { useEffect, useState } from "react";
import "./index.css";

const HighlightsPage = () => {
  const [coins, setCoins] = useState([]);
  const [mostViewed, setMostViewed] = useState([]);
  const [newCoins, setNewCoins] = useState([]);
  const [unlock, setUnlock] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        // Fetch market coins (top 50)
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false"
        );
        const data = await res.json();
        setCoins(data);

        // Fetch trending / most viewed coins
        const trendingRes = await fetch(
          "https://api.coingecko.com/api/v3/search/trending"
        );
        const trendingData = await trendingRes.json();
        console.log("Trending Data:", trendingData);
        const last = data.slice(-6);
        setMostViewed(last);

        // Fetch new coins
        const newRes = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=gecko_desc&per_page=10&page=1&sparkline=false"
        );
        const newData = await newRes.json();
        setNewCoins(newData);

        // Mock unlocks (attach fake unlock dates for demo)
        const unlocksWithDates = newData.slice(0, 5).map((c, i) => ({
          ...c,
          unlock_date: new Date(
            Date.now() + (i + 1) * 7 * 24 * 60 * 60 * 1000
          ).toLocaleDateString(),
        }));
        setUnlock(unlocksWithDates);
      } catch (error) {
        console.error("Error fetching coins:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  if (loading) return <p>Loading...</p>;

  // Top 10 trending coins
  const trending = coins.slice(0, 10);

  // Top Gainers
  const gainers = [...coins]
    .sort(
      (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
    )
    .slice(0, 10);

  // Top Losers
  const losers = [...coins]
    .sort(
      (a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h
    )
    .slice(0, 10);

  // Highest Volume
  const highestVolume = [...coins]
    .sort((a, b) => b.total_volume - a.total_volume)
    .slice(0, 10);

  // Format large numbers
  const formatNumber = (num) => {
    if (!num) return "-";
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
    return `$${num}`;
  };

  // Render table rows
  const renderRows = (list, type = "default") =>
    list.map((coin) => (
      <div className="coin-row" key={coin.id}>
        <div className="coin-info">
          <img src={coin.image} alt={coin.name} className="coin-logo" />
          {coin.name} ({coin.symbol.toUpperCase()})
        </div>

        {type === "volume" ? (
          <div className="coin-price">{formatNumber(coin.total_volume)}</div>
        ) : type === "unlock" ? (
          <div className="coin-price">{coin.unlock_date || "-"}</div>
        ) : (
          <>
            <div className="coin-price">
              {coin.current_price
                ? `$${coin.current_price.toLocaleString()}`
                : "-"}
            </div>
            <div
              className={`coin-change ${
                coin.price_change_percentage_24h >= 0 ? "up" : "down"
              }`}
            >
              {coin.price_change_percentage_24h
                ? `${
                    coin.price_change_percentage_24h >= 0 ? "▲" : "▼"
                  } ${coin.price_change_percentage_24h.toFixed(2)}%`
                : "-"}
            </div>
          </>
        )}
      </div>
    ));

  // Table section component
  const TableSection = ({ title, list, type = "default" }) => (
    <div className="trending-section">
      <h3>{title}</h3>
      <div className="coin-row header">
        <div className="coin-info">Coin</div>
        {type === "volume" ? (
          <div className="coin-info">Volume</div>
        ) : type === "unlock" ? (
          <div className="coin-info">Next Unlock Date</div>
        ) : (
          <>
            <div className="coin-info">Price</div>
            <div className="coin-info">24h</div>
          </>
        )}
      </div>
      <div className="coin-list">{renderRows(list, type)}</div>
    </div>
  );

  return (
    <div className="trending-container">
      <TableSection title="🔥 Trending Coins" list={trending} />
      <TableSection title="🚀 Top Gainers" list={gainers} />
      <TableSection title="📉 Top Losers" list={losers} />
      <TableSection
        title="🥤 Highest Volume"
        list={highestVolume}
        type="volume"
      />
      <TableSection title="✨ New Coins" list={newCoins} />
      <TableSection
        title="🔓 Incoming Token Unlocks"
        list={unlock}
        type="unlock"
      />
      <TableSection
        title="🎢 Price Change since ATH (%)
"
        list={mostViewed}
      />
      <TableSection title="🎟️️ Most Voted Coins" list={mostViewed} />
      <TableSection title="📅 Upcoming Coins" list={mostViewed} />
    </div>
  );
};

export default HighlightsPage;
