
import json
import time
import urllib.request

BASE_URL = "http://127.0.0.1:8000"

ids = [
    "FOODS_1_001_CA_1_validation",
    "FOODS_1_001_CA_2_validation",
    "FOODS_1_001_CA_3_validation",
    "FOODS_1_001_CA_4_validation",
    "FOODS_1_001_TX_1_validation",
    "FOODS_1_001_TX_2_validation",
    "FOODS_1_001_TX_3_validation",
    "FOODS_1_001_WI_1_validation",
    "FOODS_1_001_WI_2_validation",
    "FOODS_1_001_WI_3_validation"
]


def post_request(endpoint, payload):
    data = json.dumps(payload).encode("utf-8")

    request = urllib.request.Request(
        BASE_URL + endpoint,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    with urllib.request.urlopen(request) as response:
        return json.loads(response.read())


# Test individual predictions
start = time.perf_counter()

for product_id in ids:
    post_request("/predict", {
        "product_store_id": product_id
    })

individual_time = time.perf_counter() - start


# Test batch prediction
start = time.perf_counter()

batch_result = post_request("/predict/batch", {
    "product_store_ids": ids
})

batch_time = time.perf_counter() - start


print("\nPERFORMANCE RESULTS")
print("=" * 35)
print(f"Individual requests: {individual_time:.4f} seconds")
print(f"Batch request:       {batch_time:.4f} seconds")
print(f"Predictions:         {batch_result['total_predictions']}")

if batch_time > 0:
    print(f"Speed improvement:   {individual_time / batch_time:.2f}x")
