
import { useState } from "react";
import {
  Layers,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Package,
} from "lucide-react";
import { getBatchPrediction } from "./services/api";

function BatchPredictions() {
  const [productIds, setProductIds] = useState(
    "FOODS_1_001_CA_1_validation\nFOODS_1_002_CA_1_validation\nFOODS_1_003_CA_1_validation"
  );

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleBatchPredict = async () => {
    const ids = productIds
      .split(/[\n,]+/)
      .map((id) => id.trim())
      .filter(Boolean);

    if (ids.length === 0) {
      setError("Please enter at least one product-store ID.");
      return;
    }

    if (ids.length > 100) {
      setError("You can submit a maximum of 100 product-store IDs.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);
    setSubmitted(false);

    try {
      const data = await getBatchPrediction(ids);
      setResults(data.predictions || []);
      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Unable to generate batch predictions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="batch-container">
      <div className="batch-card">
        <div className="batch-heading">
          <div className="batch-icon">
            <Layers size={20} />
          </div>
          <div>
            <h2>Batch Demand Predictions</h2>
            <p>
              Generate demand forecasts for multiple product-store
              combinations in one API request.
            </p>
          </div>
        </div>

        <label htmlFor="batch-product-ids">
          PRODUCT-STORE IDs
        </label>

        <textarea
          id="batch-product-ids"
          value={productIds}
          onChange={(e) => setProductIds(e.target.value)}
          placeholder="Enter one product-store ID per line"
          rows={7}
        />

        <div className="batch-input-footer">
          <span>Enter one ID per line or separate IDs with commas.</span>
          <span>
            {productIds.split(/[\n,]+/).filter((id) => id.trim()).length}
            {" / 100 IDs"}
          </span>
        </div>

        <button
          className="batch-button"
          onClick={handleBatchPredict}
          disabled={loading || !productIds.trim()}
        >
          {loading ? (
            <>
              <Loader2 size={18} className="spin-icon" />
              Processing Batch...
            </>
          ) : (
            <>
              <Layers size={18} />
              Generate Batch Forecast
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

      {submitted && (
        <div className="batch-results">
          <div className="batch-results-header">
            <div>
              <h2>Prediction Results</h2>
              <p>Batch forecasting completed successfully.</p>
            </div>

            <div className="batch-success">
              <CheckCircle2 size={16} />
              Completed
            </div>
          </div>

          <div className="batch-summary">
            <div className="batch-summary-icon">
              <Package size={19} />
            </div>
            <div>
              <strong>{results.length}</strong>
              <span>Successful predictions</span>
            </div>
          </div>

          {results.length > 0 ? (
            <div className="batch-table-wrapper">
              <table className="batch-table">
                <thead>
                  <tr>
                    <th>Product-store ID</th>
                    <th>Historical Date</th>
                    <th>Forecast Date</th>
                    <th>Predicted Sales</th>
                    <th>Model</th>
                  </tr>
                </thead>

                <tbody>
                  {results.map((item) => (
                    <tr key={item.product_store_id}>
                      <td>{item.product_store_id}</td>
                      <td>{item.historical_date}</td>
                      <td>{item.forecast_date}</td>
                      <td className="prediction-value">
                        {Number(item.predicted_sales).toFixed(3)}
                      </td>
                      <td>{item.model_name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="batch-empty">
              The API completed the request but returned no predictions.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default BatchPredictions;
