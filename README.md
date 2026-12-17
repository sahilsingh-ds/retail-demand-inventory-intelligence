# RetailIQ — Retail Demand & Inventory Intelligence

An end-to-end retail demand forecasting and inventory intelligence system built using Python, SQL, LightGBM, Power BI, FastAPI, and React.

**Live Application:** https://retail-demand-inventory-intelligence.netlify.app/

**API Documentation:** https://retail-demand-intelligence-api.onrender.com/docs

**GitHub Repository:** https://github.com/sahilsingh-ds/retail-demand-inventory-intelligence

---

## Project Overview

Retail businesses need reliable demand forecasts to make better inventory and replenishment decisions.

RetailIQ is an end-to-end machine learning project designed to forecast product-store demand, evaluate forecasting performance against a baseline, and explore data-driven inventory replenishment policies.

The project combines data analysis, feature engineering, machine learning, inventory optimization, business intelligence, API development, and frontend integration into one application.

### Key Capabilities

- Historical retail sales analysis.
- Demand forecasting using LightGBM.
- Baseline comparison using a 7-day moving average.
- Model evaluation using WAPE, MAE, RMSE, and forecast bias.
- Reorder point and safety stock simulation.
- Interactive Power BI business intelligence dashboard.
- REST API for single and batch predictions.
- React frontend for interacting with the forecasting system.
- API health and model monitoring interface.

---

## Application Preview

**Live Application:** https://retail-demand-inventory-intelligence.netlify.app/

The React application provides four main workspaces:

| Workspace | Description |
|---|---|
| Overview | Project and model performance summary |
| Demand Forecast | Generate a prediction for an individual product-store series |
| Batch Predictions | Generate predictions for multiple product-store series |
| API Monitoring | Inspect API health and model information |

---

## Business Problem

Retail demand varies across products, stores, seasons, weekdays, and promotional periods.

Inaccurate demand estimates can make inventory planning difficult.

This project explores how historical sales patterns and machine learning can support:

- Better demand estimation.
- Product-store level forecasting.
- Forecast performance evaluation.
- Reorder point estimation.
- Safety stock planning.

The objective is to demonstrate how a forecasting model can be integrated into a practical inventory intelligence workflow.

---

## Dataset

**Dataset:** Walmart M5 Forecasting Dataset

The project uses historical Walmart sales data containing:

- 30,490 product-store time series.
- 3,049 individual products.
- 10 stores.
- Product, department, category, store, and state information.
- Daily historical sales.
- Calendar events and SNAP indicators.
- Historical selling prices.

The validation period used for model evaluation is:

**March 28, 2016 – April 24, 2016**

The dataset is historical and does not represent current retail activity.

---

## Machine Learning Approach

### Forecasting Model

**Algorithm:** LightGBM Regressor

The forecasting model uses engineered historical and contextual features to estimate next-day product-store demand.

### Feature Engineering

The model uses 29 features, including:

- Historical sales and lag features.
- Rolling mean features.
- Rolling standard deviation features.
- Price availability and price changes.
- Calendar features.
- SNAP indicators.
- Product, department, category, store, and state identifiers.
- Event names and event types.

### Baseline Model

A 7-day moving average forecasting approach was implemented as a baseline to evaluate whether the machine learning model provided an improvement.

### Model Performance

| Metric | Baseline | LightGBM |
|---|---:|---:|
| WAPE | 72.9905% | 70.2070% |
| MAE | — | 0.9734 |
| RMSE | — | 1.9430 |
| Aggregate Bias | — | -0.3575% |

**Improvement in WAPE:** 2.7835 percentage points.

The LightGBM model achieved approximately 3.81% relative improvement in WAPE compared with the baseline.

*Note: These results come from the project's validation workflow. The validation period was also used for early stopping and model evaluation, so these results should not be interpreted as independent test-set performance.*

---

## Inventory Optimization

The project explores inventory replenishment using reorder point and safety stock calculations.

The selected policy was **ROP_975**.

| Inventory Metric | Result |
|---|---:|
| Empirical rolling 7-day coverage | 95.8183% |
| Average reorder point | 20.1695 |
| Average safety stock | 10.725 |

The simulation evaluates how forecast demand and historical demand variability can inform inventory planning.

**Important limitation:** The M5 dataset does not contain actual inventory levels, stockout records, supplier lead times, or inventory costs. Therefore, the reported coverage is an empirical rolling-window simulation result, not a measured real-world service level or stockout reduction.

---

## Power BI Dashboard

The project includes an interactive Power BI dashboard for exploring retail demand and forecasting performance.

**Dashboard file:** `dashboard/Retail_Demand_dashboard.pbix`

**Dashboard preview:**

![Retail Demand Power BI Dashboard](dashboard/dashboard_overview.png)

The dashboard complements the machine learning application by providing a business intelligence view of the historical retail data.

---

## API Development

The forecasting model is exposed through a REST API developed using FastAPI.

**Live API:** https://retail-demand-intelligence-api.onrender.com/

**Interactive Swagger Documentation:** https://retail-demand-intelligence-api.onrender.com/docs

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/health` | API health status |
| GET | `/model-info` | Model metadata and feature information |
| POST | `/predict` | Single product-store prediction |
| POST | `/predict/batch` | Batch product-store predictions |

### Example Prediction

Example product-store identifier:

`FOODS_1_001_CA_1_validation`

Example response:

```json
{
  "product_store_id": "FOODS_1_001_CA_1_validation",
  "historical_date": "2016-04-24",
  "forecast_date": "2016-04-25",
  "predicted_sales": 0.959292917744876,
  "model_name": "LightGBM Regressor"
}
```

The API uses the latest available historical feature row for the requested product-store series.

Because the dataset ends on April 24, 2016, the example prediction is for April 25, 2016. It is not a live forecast for the current date.

---

## API Performance

The API was optimized to read only the latest relevant feature file instead of loading unnecessary historical feature data for every prediction.

Observed local benchmark results:

| Operation | Execution Time |
|---|---:|
| Initial single prediction | 5.265 seconds |
| Optimized single prediction | 0.21 seconds |
| 10 individual requests | 1.7187 seconds |
| One batch request for 10 products | 0.1677 seconds |

These are individual local benchmark observations, not guaranteed production latency figures.

---

## Technology Stack

| Area | Technologies |
|---|---|
| Programming | Python |
| Data Analysis | Pandas, NumPy |
| Visualization | Matplotlib, Seaborn |
| Machine Learning | LightGBM, Scikit-learn |
| Database / Querying | SQL |
| Business Intelligence | Power BI |
| API Development | FastAPI, Pydantic |
| Frontend | React, Vite, JavaScript |
| Styling | CSS |
| Model Persistence | Joblib |
| Backend Deployment | Render |
| Frontend Deployment | Netlify |
| Version Control | Git, GitHub |

---

## Project Structure

```text
retail-demand-inventory-intelligence/
│
├── api/
│   ├── main.py
│   ├── model_loader.py
│   ├── predictor.py
│   ├── schemas.py
│   ├── benchmark.py
│   ├── requirements.txt
│   └── requirements-lock.txt
│
├── dashboard/
│   ├── Retail_Demand_dashboard.pbix
│   └── dashboard_overview.png
│
├── data/
│   └── processed/
│       ├── advanced_forecasting_updated/
│       └── features/
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── Forecast.jsx
│   │   ├── BatchPredictions.jsx
│   │   ├── APIMonitoring.jsx
│   │   └── App.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── models/
├── notebooks/
├── sql/
├── .gitignore
├── .python-version
├── README.md
└── render.yaml
```

Large raw dataset files and unnecessary intermediate artifacts are excluded from GitHub.

---

## Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/sahilsingh-ds/retail-demand-inventory-intelligence.git

cd retail-demand-inventory-intelligence
```

### 2. Start the Backend API

```bash
cd api

pip install -r requirements.txt

uvicorn main:app --reload
```

The API will run at:

`http://127.0.0.1:8000`

Swagger documentation:

`http://127.0.0.1:8000/docs`

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend

npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

*Note: The trained model and latest processed feature files must be available at the expected project paths for local prediction requests.*

---

## Limitations and Future Improvements

### Current Limitations

- The forecasting workflow uses historical data ending in April 2016.
- Model evaluation uses a validation period that also contributes to early stopping.
- Actual inventory and stockout information is unavailable.
- Supplier lead times and inventory holding costs are not included.
- Inventory coverage is based on a simulated rolling-window policy.

### Potential Improvements

- Evaluate performance on an independent future test period.
- Incorporate real-time sales and inventory data.
- Add supplier lead-time modelling.
- Introduce stockout and lost-sales analysis.
- Develop automated replenishment recommendations.
- Add additional forecasting models for comparison.
- Implement scheduled model retraining and monitoring.

---

## Author

**Sahil Singh**

B.Tech — Computer Science Engineering

Interested in Data Science, Machine Learning, Data Analytics, and building practical AI-powered applications.

**GitHub:** https://github.com/sahilsingh-ds

---

*RetailIQ — Turning historical retail data into demand forecasts and inventory intelligence.*