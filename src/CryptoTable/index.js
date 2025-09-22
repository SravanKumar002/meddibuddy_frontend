import React, { useState, useEffect } from "react";
import "./index.css";

const CryptoTable = () => {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=true&price_change_percentage=1h,24h,7d"
        );
        const data = await res.json();
        setCoins(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const getChangeClass = (val) => {
    if (val > 0) return "up";
    if (val < 0) return "down";
    return "neutral";
  };

  return (
    <div className="table-container">
      <table className="crypto-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Coin</th>
            <th></th>
            <th>Price</th>
            <th>1h</th>
            <th>24h</th>
            <th>7d</th>
            <th>24h Volume</th>
            <th>Market Cap</th>
            <th>Last 7 Days</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin, index) => (
            <tr key={coin.id}>
              <td>{index + 1}</td>
              <td>
                <img src={coin.image} alt={coin.name} className="coin-logo" />
              </td>
              <td className="coin-name">
                <span className="name">{coin.name}</span>{" "}
                <span className="symbol">{coin.symbol.toUpperCase()}</span>
                <button className="buy-btn">Buy</button>
              </td>
              <td>${coin.current_price.toLocaleString()}</td>
              <td
                className={getChangeClass(
                  coin.price_change_percentage_1h_in_currency
                )}
              >
                {coin.price_change_percentage_1h_in_currency?.toFixed(2)}%
              </td>
              <td
                className={getChangeClass(
                  coin.price_change_percentage_24h_in_currency
                )}
              >
                {coin.price_change_percentage_24h_in_currency?.toFixed(2)}%
              </td>
              <td
                className={getChangeClass(
                  coin.price_change_percentage_7d_in_currency
                )}
              >
                {coin.price_change_percentage_7d_in_currency?.toFixed(2)}%
              </td>
              <td>${coin.total_volume.toLocaleString()}</td>
              <td>${coin.market_cap.toLocaleString()}</td>
              <td>
                {coin.sparkline_in_7d ? (
                  <svg
                    viewBox="0 0 100 40"
                    className="sparkline"
                    preserveAspectRatio="none"
                  >
                    <polyline
                      fill="none"
                      stroke={
                        coin.price_change_percentage_7d_in_currency >= 0
                          ? "green"
                          : "red"
                      }
                      strokeWidth="2"
                      points={coin.sparkline_in_7d.price
                        .map(
                          (p, i, arr) =>
                            `${(i / arr.length) * 100},${
                              40 -
                              ((p - Math.min(...arr)) /
                                (Math.max(...arr) - Math.min(...arr))) *
                                40
                            }`
                        )
                        .join(" ")}
                    />
                  </svg>
                ) : (
                  "N/A"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CryptoTable;
