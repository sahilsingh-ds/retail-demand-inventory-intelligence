
import { useState } from "react";
import { getPrediction } from "./services/api";
import { TrendingUp, Loader2, AlertCircle } from "lucide-react";

function Forecast() {
  const [productId, setProductId] = useState(
    "FOODS_1_001_CA_1_validation"
  );
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePredict = async () => {
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const result = await getPrediction(productId.trim());
      setPrediction(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forecast-container">
      <div className="forecast-card">
        <h2>Generate Demand Forecast</h2>
        <p>
          Enter a valid product-store ID to predict next-day demand
          using the LightGBM forecasting model.
        </p>

        <label htmlFor="product-id">Product-store ID</label>

        <input
          id="product-id"
          type="text"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          placeholder="FOODS_1_001_CA_1_validation"
        />

        <button
          className="forecast-button"
          onClick={handlePredict}
          disabled={loading || !productId.trim()}
        >
          {loading ? (
            <>
              <Loader2 size={18} />
              Generating...
            </>
          ) : (
            <>
              <TrendingUp size={18} />
              Generate Forecast
            </>
          )}
        </button>

        {error && (
          <div className="forecast-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}
      </div>

      {prediction && (
        <div className="forecast-result">
          <span className="result-label">PREDICTED SALES</span>
          <h2>{prediction.predicted_sales.toFixed(3)}</h2>

          <div className="result-details">
            <div>
              <small>Product-store ID</small>
              <strong>{prediction.product_store_id}</strong>
            </div>

            <div>
              <small>Historical date</small>
              <strong>{prediction.historical_date}</strong>
            </div>

            <div>
              <small>Forecast date</small>
              <strong>{prediction.forecast_date}</strong>
            </div>

            <div>
              <small>Model</small>
              <strong>{prediction.model_name}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Forecast;
