from pathlib import Path
import joblib

# Project root directory
PROJECT_ROOT = Path(__file__).resolve().parent.parent

# Trained model path
MODEL_PATH = (
    PROJECT_ROOT
    / "data"
    / "processed"
    / "advanced_forecasting_updated"
    / "lightgbm_advanced_model.joblib"
)

# Load trained model
model = joblib.load(MODEL_PATH)

# Extract expected feature names
FEATURE_COLUMNS = model.feature_name_

# Categorical columns used during training
CATEGORICAL_COLUMNS = [
    "item_id",
    "dept_id",
    "cat_id",
    "store_id",
    "state_id",
    "weekday",
    "event_name_1",
    "event_type_1",
    "event_name_2",
    "event_type_2",
]

# Restore original categorical metadata
CATEGORICAL_METADATA = model.booster_.pandas_categorical

print("Model loaded successfully!")
print("Model type:", type(model).__name__)
print("Expected features:", len(FEATURE_COLUMNS))
print("Categorical columns:", len(CATEGORICAL_COLUMNS))