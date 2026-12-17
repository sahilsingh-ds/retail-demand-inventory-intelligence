
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  const data = await response.json();

  if (!response.ok) {
    const message =
      data.detail || `Request failed: ${endpoint}`;

    throw new Error(
      typeof message === "string"
        ? message
        : JSON.stringify(message)
    );
  }

  return data;
}

export async function getPrediction(productStoreId) {
  return apiRequest("/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_store_id: productStoreId,
    }),
  });
}

export async function getBatchPrediction(productStoreIds) {
  return apiRequest("/predict/batch", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_store_ids: productStoreIds,
    }),
  });
}

export async function getHealth() {
  return apiRequest("/health");
}

export async function getModelInfo() {
  return apiRequest("/model-info");
}
