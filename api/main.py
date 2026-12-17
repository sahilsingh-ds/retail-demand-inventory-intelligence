
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from model_loader import PROJECT_ROOT, model
from predictor import predict_next_day, predict_batch
from schemas import (
    PredictionRequest,
    PredictionResponse,
    BatchPredictionRequest,
    BatchPredictionResponse
)
import logging

# Configure application logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    handlers=[
        logging.StreamHandler()
    ]
)

logger = logging.getLogger("retail_demand_api")


app = FastAPI(
    title="Retail Demand & Inventory Intelligence API",
    description="One-day-ahead retail demand forecasting using LightGBM.",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://retail-demand-inventory-intelligence.netlify.app"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)

FEATURES_DIR = PROJECT_ROOT / "data" / "processed" / "features"


def get_latest_feature_file():
    """Identify the latest available feature file."""

    feature_files = sorted(
        FEATURES_DIR.glob("features_*.parquet"),
        key=lambda path: int(path.stem.split("_")[1]),
        reverse=True
    )

    if not feature_files:
        raise HTTPException(
            status_code=500,
            detail="No feature files found."
        )

    return feature_files[0]


@app.get("/")
def home():
    return {
        "message": "Retail Demand Forecasting API is running",
        "model": "LightGBM Regressor"
    }


@app.get("/health")
def health():

    model_loaded = model is not None

    return {
        "status": "healthy" if model_loaded else "unhealthy",
        "model_loaded": model_loaded,
        "model_name": type(model).__name__ if model_loaded else None
    }


@app.get("/model-info")
def model_info():
    return {
        "model_name": type(model).__name__,
        "model_type": "Regression",
        "algorithm": "LightGBM",
        "number_of_features": model.n_features_in_,
        "features": model.feature_name_
    }


@app.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):
    logger.info("Single prediction requested for product: %s",
        request.product_store_id
    )

    product_store_id = request.product_store_id
    latest_file = get_latest_feature_file()

    latest_row = pd.read_parquet(
        latest_file,
        filters=[("id", "==", product_store_id)]
    )

    if latest_row.empty:
        raise HTTPException(
            status_code=404,
            detail="Product-store ID not found."
        )

    latest_row = (
        latest_row
        .sort_values("date")
        .tail(1)
    )

    try:
        predicted_sales = predict_next_day(latest_row)
        logger.info(
            "Prediction successful for %s | predicted_sales: %.4f",
            product_store_id,
            predicted_sales
        )

    except Exception as error:
        logger.exception(
            "Prediction failed for product: %s",
            product_store_id
        )
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(error)}"
        )

    historical_date = pd.to_datetime(
        latest_row["date"].iloc[0]
    ).date()

    forecast_date = historical_date + pd.Timedelta(days=1)

    return PredictionResponse(
        product_store_id=product_store_id,
        historical_date=historical_date,
        forecast_date=forecast_date,
        predicted_sales=predicted_sales,
        model_name="LightGBM Regressor"
    )


@app.post(
    "/predict/batch",
    response_model=BatchPredictionResponse
)
def predict_batch_endpoint(request: BatchPredictionRequest):
    logger.info(
        "Batch prediction requested | number of products: %d",
        len(request.product_store_ids)
    )

    product_store_ids = request.product_store_ids
    latest_file = get_latest_feature_file()

    latest_rows = pd.read_parquet(
        latest_file,
        filters=[("id", "in", product_store_ids)]
    )

    # Validate requested product-store IDs
    found_ids = set(latest_rows["id"].unique())
    missing_ids = set(product_store_ids) - found_ids

    if missing_ids:
        logger.warning(
            "Batch request contains missing product IDs: %s",
            sorted(missing_ids)
        )
        raise HTTPException(
            status_code=404,
            detail={
                "message": "Some product-store IDs were not found.",
                "missing_ids": sorted(missing_ids)
            }
        )

    # Select the latest feature row for each ID
    latest_rows = (
        latest_rows
        .sort_values("date")
        .groupby("id")
        .tail(1)
    )

    # Preserve the order of IDs in the request
    latest_rows = (
        latest_rows
        .set_index("id")
        .loc[product_store_ids]
        .reset_index()
    )

    try:
        predicted_sales_list = predict_batch(latest_rows)
        logger.info(
            "Batch prediction successful | predictions: %d",
            len(predicted_sales_list)
        )

    except Exception as error:
        logger.exception("Batch prediction failed.")
        raise HTTPException(
            status_code=500,
            detail=f"Batch prediction failed: {str(error)}"
        )

    predictions = []

    for (_, row), predicted_sales in zip(
        latest_rows.iterrows(),
        predicted_sales_list
    ):

        historical_date = pd.to_datetime(
            row["date"]
        ).date()

        forecast_date = historical_date + pd.Timedelta(days=1)

        predictions.append(
            PredictionResponse(
                product_store_id=row["id"],
                historical_date=historical_date,
                forecast_date=forecast_date,
                predicted_sales=predicted_sales,
                model_name="LightGBM Regressor"
            )
        )

    return BatchPredictionResponse(
        predictions=predictions,
        total_predictions=len(predictions)
    )
