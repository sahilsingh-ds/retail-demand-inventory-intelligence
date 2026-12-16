
import re
from datetime import date

from pydantic import BaseModel, Field, field_validator


# Expected M5 product-store ID format
PRODUCT_ID_PATTERN = (
    r"^[A-Z]+_[0-9]+_[0-9]{3}_[A-Z]{2}_[0-9]+_validation$"
)


class PredictionRequest(BaseModel):
    product_store_id: str = Field(
        ...,
        min_length=1,
        max_length=100,
        examples=["FOODS_1_001_CA_1_validation"]
    )

    @field_validator("product_store_id")
    @classmethod
    def validate_product_store_id(cls, value):

        if not value.strip():
            raise ValueError("Product-store ID cannot be empty.")

        if not re.fullmatch(PRODUCT_ID_PATTERN, value):
            raise ValueError("Invalid product-store ID format.")

        return value


class BatchPredictionRequest(BaseModel):
    product_store_ids: list[str] = Field(
        ...,
        min_length=1,
        max_length=100,
        examples=[[
            "FOODS_1_001_CA_1_validation",
            "FOODS_1_002_CA_1_validation",
            "FOODS_1_003_CA_1_validation"
        ]]
    )

    @field_validator("product_store_ids")
    @classmethod
    def validate_product_store_ids(cls, values):

        # Reject empty IDs and whitespace
        if any(not value.strip() for value in values):
            raise ValueError("Product-store IDs cannot be empty.")

        # Validate ID format
        for value in values:
            if not re.fullmatch(PRODUCT_ID_PATTERN, value):
                raise ValueError(
                    f"Invalid product-store ID format: {value}"
                )

        # Reject duplicate IDs
        if len(values) != len(set(values)):
            raise ValueError(
                "Duplicate product-store IDs are not allowed."
            )

        return values


class PredictionResponse(BaseModel):
    product_store_id: str
    historical_date: date
    forecast_date: date
    predicted_sales: float
    model_name: str


class BatchPredictionResponse(BaseModel):
    predictions: list[PredictionResponse]
    total_predictions: int
