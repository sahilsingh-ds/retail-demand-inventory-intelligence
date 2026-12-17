
import { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Cpu,
  Layers,
  Database,
  Clock,
} from "lucide-react";

import { getHealth, getModelInfo } from "./services/api";

function APIMonitoring() {
  const [health, setHealth] = useState(null);
  const [model, setModel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastChecked, setLastChecked] = useState(null);

  const fetchMonitoringData = async () => {
    setLoading(true);
    setError("");

    try {
      const [healthData, modelData] = await Promise.all([
        getHealth(),
        getModelInfo(),
      ]);

      setHealth(healthData);
      setModel(modelData);
      setLastChecked(new Date());
    } catch (err) {
      setError(err.message || "Unable to retrieve monitoring data.");
      setHealth(null);
      setModel(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMonitoringData();
  }, []);

  const isHealthy =
    health?.status === "healthy" && health?.model_loaded === true;

  return (
    <div className="monitoring-container">
      <div className="monitoring-header">
        <div>
          <h2>System Health & Model Monitoring</h2>
          <p>
            Live information retrieved from your deployed FastAPI service.
          </p>
        </div>

        <button
          className="refresh-button"
          onClick={fetchMonitoringData}
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? "spin-icon" : ""} />
          {loading ? "Refreshing..." : "Refresh Status"}
        </button>
      </div>

      {error && (
        <div className="forecast-error">
          <XCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="monitoring-grid">
        <div className="monitor-card">
          <div className="monitor-card-top">
            <span>API STATUS</span>
            <Activity size={19} />
          </div>

          <h3 className={isHealthy ? "online-text" : "offline-text"}>
            {loading ? "Checking..." : health?.status || "Unavailable"}
          </h3>

          <p>FastAPI service health</p>
        </div>

        <div className="monitor-card">
          <div className="monitor-card-top">
            <span>MODEL STATUS</span>
            <Cpu size={19} />
          </div>

          <h3 className={health?.model_loaded ? "online-text" : "offline-text"}>
            {loading
              ? "Checking..."
              : health?.model_loaded
                ? "Loaded"
                : "Unavailable"}
          </h3>

          <p>Model availability reported by API</p>
        </div>

        <div className="monitor-card">
          <div className="monitor-card-top">
            <span>ALGORITHM</span>
            <Layers size={19} />
          </div>

          <h3>{loading ? "Loading..." : model?.algorithm || "—"}</h3>

          <p>Forecasting algorithm</p>
        </div>

        <div className="monitor-card">
          <div className="monitor-card-top">
            <span>MODEL FEATURES</span>
            <Database size={19} />
          </div>

          <h3>{loading ? "—" : model?.number_of_features ?? "—"}</h3>

          <p>Input features used by model</p>
        </div>
      </div>

      <div className="monitoring-panel">
        <div className="monitoring-panel-heading">
          <div>
            <h3>Model Information</h3>
            <p>Metadata returned by the model-info endpoint.</p>
          </div>

          <CheckCircle2
            size={21}
            color={model ? "#2dd4bf" : "#64748b"}
          />
        </div>

        <div className="model-details-grid">
          <div>
            <span>Model Name</span>
            <strong>{model?.model_name || "—"}</strong>
          </div>

          <div>
            <span>Algorithm</span>
            <strong>{model?.algorithm || "—"}</strong>
          </div>

          <div>
            <span>Problem Type</span>
            <strong>{model?.model_type || "—"}</strong>
          </div>

          <div>
            <span>Number of Features</span>
            <strong>{model?.number_of_features ?? "—"}</strong>
          </div>
        </div>
      </div>

      <div className="monitoring-panel">
        <div className="monitoring-panel-heading">
          <div>
            <h3>Model Input Features</h3>
            <p>
              The {model?.features?.length || 0} features expected by the
              forecasting model.
            </p>
          </div>

          <span className="feature-count">
            {model?.features?.length || 0} FEATURES
          </span>
        </div>

        <div className="feature-list">
          {model?.features?.map((feature, index) => (
            <div className="feature-item" key={feature}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{feature}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="last-checked">
        <Clock size={15} />
        Last checked:{" "}
        {lastChecked ? lastChecked.toLocaleString() : "Not checked yet"}
      </div>
    </div>
  );
}

export default APIMonitoring;
