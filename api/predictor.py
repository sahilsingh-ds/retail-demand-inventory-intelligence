import pandas as pd

from model_loader import (
    model,
    FEATURE_COLUMNS,
    CATEGORICAL_COLUMNS,
    CATEGORICAL_METADATA,
)


def predict_next_day(row: pd.DataFrame) -> float:
    """
    Generate a one-day-ahead sales prediction
    for one product-store combination.
    """

    if len(row) != 1:
        raise ValueError("Exactly one feature row is required.")

    # Select features in the exact training order
    X = row[FEATURE_COLUMNS].copy()

    # Restore original categorical definitions
    for col, categories in zip(
        CATEGORICAL_COLUMNS,
        CATEGORICAL_METADATA
    ):
        X[col] = pd.Categorical(
            X[col],
            categories=categories
        )

    # Generate prediction
    prediction = model.predict(X)

    return float(prediction[0])

def predict_batch(rows: pd.DataFrame) -> list[float]:
    """
    Generate predictions for multiple product-store combinations.
    """

    if rows.empty:
        raise ValueError("At least one feature row is required.")

    # Select features in the exact training order
    X = rows[FEATURE_COLUMNS].copy()

    # Restore original categorical definitions
    for col, categories in zip(
        CATEGORICAL_COLUMNS,
        CATEGORICAL_METADATA
    ):
        X[col] = pd.Categorical(
            X[col],
            categories=categories
        )

    # Generate all predictions in one model call
    predictions = model.predict(X)

    return predictions.tolist()