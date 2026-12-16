
# Retail Demand & Inventory Intelligence System

An end-to-end machine learning and business intelligence project that forecasts retail product demand and supports inventory planning using the Walmart M5 dataset.

The project combines data analytics, feature engineering, machine learning, inventory optimization, Power BI visualization, and API development into one integrated solution.

---

## Project Overview

Retail businesses need accurate demand forecasts to make better inventory decisions, reduce excess stock, and maintain product availability.

This project develops a demand forecasting system using LightGBM to predict next-day sales for individual product-store combinations.

It also evaluates inventory reorder point policies and presents business insights through an interactive Power BI dashboard.

## Power BI Dashboard

### Page 1 — Executive Overview

![Retail Demand Dashboard - Executive Overview](dashboard/dashboard_overview.png)

*Executive dashboard presenting retail sales trends, demand patterns, and key business metrics.*

### Page 2 — Inventory & Demand Intelligence

<!-- Add the second dashboard screenshot here when available. -->

---

## Key Features

- Exploratory Data Analysis (EDA)
- Historical retail sales analysis
- Advanced feature engineering
- Demand forecasting using LightGBM
- Baseline comparison using a 7-day moving average
- Model evaluation using MAE, RMSE, and WAPE
- Inventory reorder point and safety stock simulation
- Power BI business intelligence dashboard
- FastAPI prediction service
- Single-product and batch prediction
- Input validation and structured logging

---

## Machine Learning Model

**Algorithm:** LightGBM Regressor

**Prediction objective:** One-day-ahead retail demand forecasting.

**Dataset:** Walmart M5 Forecasting dataset.

### Model Performance

| Metric | Result |
|---|---:|
| Baseline WAPE | 72.99% |
| LightGBM WAPE | 70.21% |
| MAE | 0.9734 |
| RMSE | 1.9430 |
| Aggregate Bias | -0.36% |
| WAPE Improvement | 2.78 percentage points |

The LightGBM model improved WAPE by approximately 3.81% relative to the baseline.

*Evaluation was performed on the M5 validation period. These results should not be interpreted as independent test-set performance.*

---

## Inventory Optimization

The project evaluates reorder point policies using historical demand patterns and rolling-window simulation.

**Selected policy:** ROP_975

| Metric | Result |
|---|---:|
| Empirical Rolling-Window Coverage | 95.82% |
| Average Reorder Point | 20.17 units |
| Average Safety Stock | 10.73 units |

These figures represent simulation results, not measured real-world service levels or actual stockout reductions.

---

## API Development

A FastAPI application exposes the trained LightGBM model through REST endpoints.

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/health` | API health check |
| GET | `/model-info` | Model and feature information |
| POST | `/predict` | Single product-store prediction |
| POST | `/predict/batch` | Batch predictions |

Interactive API documentation is available at:

`/docs`

### Example Single Prediction Request

```json
{
  "product_store_id": "FOODS_1_001_CA_1_validation"
}
```

### Example Prediction Response

```json
{
  "product_store_id": "FOODS_1_001_CA_1_validation",
  "historical_date": "2016-04-24",
  "forecast_date": "2016-04-25",
  "predicted_sales": 0.959292917744876,
  "model_name": "LightGBM Regressor"
}
```

The API also supports batch requests, product ID validation, missing-product handling, and structured application logging.

---

## Technology Stack

### Programming & Data Analysis
- Python
- Pandas
- NumPy
- PyArrow

### Machine Learning
- LightGBM
- Scikit-learn
- Joblib

### Visualization & Business Intelligence
- Matplotlib
- Seaborn
- Power BI

### API Development
- FastAPI
- Pydantic
- Uvicorn

### Development Tools
- Jupyter Notebook
- VS Code
- Git
- GitHub

---

## Project Structure

```text
Retail_Demand_intelligence/
│
├── api/
│   ├── main.py
│   ├── model_loader.py
│   ├── predictor.py
│   ├── schemas.py
│   ├── requirements.txt
│   └── benchmark.py
│
├── dashboard/
│   ├── Retail_Demand_dashboard.pbix
│   └── dashboard_overview.png
│
├── data/
│   └── processed/
│       ├── advanced_forecasting_updated/
│       │   └── lightgbm_advanced_model.joblib
│       └── features/
│           └── features_20.parquet
│
├── notebooks/
│   ├── 01_data_understanding.ipynb
│   ├── 02_data_preparation.ipynb
│   ├── 03_eda.ipynb
│   ├── 04_feature_engineering.ipynb
│   ├── 05_baseline_forecasting_updated.ipynb
│   ├── 06_ Advanced_Forecasting.ipynb
│   ├── 07_forecast_evaluation_inventory_opitimization.ipynb
│   ├── 08_PowerBi_Dashboard_preparation.ipynb
│   └── 09_Final_Business_Insights_and_Recommendations.ipynb
│
├── .gitignore
├── render.yaml
└── README.md
```

---

## Running the API Locally

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Retail_Demand_intelligence
```

### 2. Navigate to the API folder

```bash
cd api
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the environment

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Start the FastAPI server

```bash
python -m uvicorn main:app --reload
```

### 7. Open API documentation

```text
http://127.0.0.1:8000/docs
```

---

## Dataset

This project uses the Walmart M5 Forecasting dataset, containing:

- Historical daily sales
- Product and store information
- Calendar events
- Promotional SNAP indicators
- Product selling prices

The dataset covers multiple products across California, Texas, and Wisconsin stores.

---

## Important Limitations

- The historical dataset ends on April 24, 2016.
- Predictions use the latest available historical feature rows.
- Real-time forecasting requires updated sales data and recalculated features.
- Actual inventory levels, stockouts, supplier lead times, and operational costs are unavailable in the dataset.
- Inventory optimization results are based on historical simulation.

---

## Future Improvements

- React-based interactive frontend
- Cloud deployment
- Real-time sales data ingestion
- Automated model retraining
- Multi-day recursive forecasting
- Live inventory monitoring

---

## Author

**Sahil Singh**

B.Tech — Computer Science Engineering

Interested in Data Science, Machine Learning, and Analytics.
