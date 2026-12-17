
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  TrendingUp,
  Package,
  Activity,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Menu,
} from "lucide-react";

import "./App.css";
import Forecast from "./Forecast";
import BatchPredictions from "./BatchPredictions";
import APIMonitoring from "./APIMonitoring";

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [modelLoaded, setModelLoaded] = useState(false);

  useEffect(() => {
    const checkAPI = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/health`
        );

        if (!response.ok) {
          throw new Error("API unavailable");
        }

        const data = await response.json();

        setApiStatus(
          data.status === "healthy" ? "Online" : "Unavailable"
        );
        setModelLoaded(data.model_loaded);
      } catch (error) {
        setApiStatus("Offline");
        setModelLoaded(false);
        console.error("API health check failed:", error);
      }
    };

    checkAPI();
  }, []);

  const navigation = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Demand Forecast", icon: TrendingUp },
    { name: "Batch Predictions", icon: Package },
    { name: "API Monitoring", icon: Activity },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">R</div>
          <div>
            <h2>RetailIQ</h2>
            <span>INTELLIGENCE SYSTEM</span>
          </div>
        </div>

        <div className="nav-section">
          <p className="nav-label">WORKSPACE</p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="system-status">
            <span
              className={`status-dot ${
                apiStatus === "Online" ? "" : "status-offline"
              }`}
            ></span>

            <div>
              <strong>API {apiStatus}</strong>
              <small>
                {modelLoaded
                  ? "LightGBM model loaded"
                  : "Model unavailable"}
              </small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <Menu size={20} />
            <span>Workspace</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">
            <button className="icon-button">
              <Search size={19} />
            </button>

            <button className="icon-button">
              <Bell size={19} />
            </button>

            <div className="profile">
              <div className="avatar">S</div>

              <div className="profile-info">
                <strong>Administrator</strong>
                <small>Data Analyst</small>
              </div>

              <ChevronDown size={16} />
            </div>
          </div>
        </header>

        <section className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">RETAIL ANALYTICS PLATFORM</p>
              <h1>{activePage}</h1>
              <p className="subtitle">
                Monitor demand patterns and generate intelligent sales forecasts.
              </p>
            </div>

            <div className="date-display">
              <span
                className={`status-dot ${
                  apiStatus === "Online" ? "" : "status-offline"
                }`}
              ></span>
              {apiStatus === "Online"
                ? "MODEL ENGINE ACTIVE"
                : `API ${apiStatus.toUpperCase()}`}
            </div>
          </div>

          {activePage === "Demand Forecast" ? (
            <Forecast />
          ) : activePage === "Batch Predictions" ? (
            <BatchPredictions />
          ) : activePage === "API Monitoring" ? (
            <APIMonitoring />
          ) : (
            <>
              <div className="welcome-banner">
                <div>
                  <span className="banner-label">
                    DEMAND INTELLIGENCE
                  </span>

                  <h2>Make smarter inventory decisions.</h2>

                  <p>
                    Predict product demand, analyze sales patterns and support
                    inventory planning with machine learning.
                  </p>
                </div>

                <div className="banner-graphic">
                  <TrendingUp size={70} strokeWidth={1.2} />
                </div>
              </div>

              <div className="section-heading">
                <div>
                  <h2>System Overview</h2>
                  <p>Your forecasting platform at a glance.</p>
                </div>
              </div>

              <div className="metric-grid">
                <div className="metric-card">
                  <div className="metric-top">
                    <span>MODEL</span>
                    <TrendingUp size={19} />
                  </div>
                  <h3>LightGBM</h3>
                  <p>Regression engine</p>
                </div>

                <div className="metric-card">
                  <div className="metric-top">
                    <span>FEATURES</span>
                    <Activity size={19} />
                  </div>
                  <h3>29</h3>
                  <p>Model input features</p>
                </div>

                <div className="metric-card">
                  <div className="metric-top">
                    <span>VALIDATION WAPE</span>
                    <Package size={19} />
                  </div>
                  <h3>70.21%</h3>
                  <p>Historical validation result</p>
                </div>

                <div className="metric-card">
                  <div className="metric-top">
                    <span>API STATUS</span>
                    <Activity size={19} />
                  </div>
                  <h3 className={apiStatus === "Online" ? "online-text" : ""}>
                    {apiStatus}
                  </h3>
                  <p>Prediction service status</p>
                </div>
              </div>

              <div className="bottom-grid">
                <div className="panel">
                  <h3>Forecasting Workspace</h3>

                  <p>
                    Generate next-day demand predictions for individual
                    products and multiple product-store combinations.
                  </p>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage("Demand Forecast")}
                  >
                    Open Forecasting <TrendingUp size={17} />
                  </button>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage("Batch Predictions")}
                  >
                    Open Batch Predictions <Package size={17} />
                  </button>
                </div>

                <div className="panel">
                  <h3>Model Information</h3>

                  <div className="info-row">
                    <span>Algorithm</span>
                    <strong>LightGBM Regressor</strong>
                  </div>

                  <div className="info-row">
                    <span>Problem type</span>
                    <strong>Regression</strong>
                  </div>

                  <div className="info-row">
                    <span>Forecast horizon</span>
                    <strong>1 Day Ahead</strong>
                  </div>

                  <div className="info-row">
                    <span>Input features</span>
                    <strong>29</strong>
                  </div>
                </div>
              </div>

              <footer>
                RetailIQ · Retail Demand & Inventory Intelligence System
                <span>Powered by FastAPI + LightGBM</span>
              </footer>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
