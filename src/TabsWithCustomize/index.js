import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./index.css";

const TabsWithCustomize = () => {
  const [open, setOpen] = useState(false);

  const tabs = [
    {
      id: "cryptocurrencies",
      label: "All",
      icon: "fa-ranking-star",
      link: "/",
    },
    {
      id: "highlights",
      label: "Highlights",
      icon: "fa-list-ol",
      link: "/en/highlights",
    },
    {
      id: "categories",
      label: "Categories",
      icon: "fa-shapes",
      link: "/en/categories",
    },
    { id: "robotics", label: "🔥 Robotics", link: "/en/categories/robotics" },
    {
      id: "sidechain",
      label: "🔥 SideChain",
      link: "/en/categories/sidechain",
    },
    {
      id: "binance-alpha-spotlight",
      label: "🔥 Binance Alpha Spotlight",
      link: "/en/categories/binance-alpha-spotlight",
    },
  ];

  return (
    <div className="tabs-container">
      <div className="tabs-nav">
        {tabs.map((tab) => (
          <NavLink
            key={tab.id}
            to={tab.link}
            className={({ isActive }) => `tab-item ${isActive ? "active" : ""}`}
          >
            {tab.icon && <i className={`fas ${tab.icon}`} />} {tab.label}
          </NavLink>
        ))}
      </div>

      <div className="dropdown">
        <button
          className={`dropdown-btn ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <i className="far fa-sparkles"></i>
          <span className="btn-text">Customize</span>
        </button>
      </div>
    </div>
  );
};

export default TabsWithCustomize;
