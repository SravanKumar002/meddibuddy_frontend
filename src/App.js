import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "./App.css";

import CryptoDashboard from "./Cryptocurrencydashboard";
import TabsWithCustomize from "./TabsWithCustomize";
import CryptoTable from "./CryptoTable";
import HighlightsPage from "./HighlightsPage/index.js";

function Layout({ children }) {
  const location = useLocation();

  const isHighlightsPage = location.pathname === "/en/highlights";

  return (
    <div className="App">
      {!isHighlightsPage && (
        <>
          <h1 className="crpto-heading">Cryptocurrency Prices by Market Cap</h1>
          <p>
            The global cryptocurrency market cap today is $4.06 Trillion, a 2.2%
            change in the last 24 hours.
          </p>
        </>
      )}
      {children}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <CryptoDashboard />
                <TabsWithCustomize />
                <CryptoTable />
              </>
            }
          />

          <Route
            path="/en/highlights"
            element={
              <div className="highlights-wrapper">
                <h2 className="crpto-heading">Crypto Highlights</h2>
                <p>
                  Which cryptocurrencies are people more interested in? Track
                  and discover the most interesting cryptocurrencies based on
                  market trends and CoinGecko activity.
                </p>
                <HighlightsPage />
              </div>
            }
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
