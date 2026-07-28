// Centralized place for all backend API calls.
// Keeping fetch logic here (instead of inside components) keeps
// components focused purely on rendering UI.

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function handleResponse(response) {
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message = body?.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return body;
}

export async function fetchDatasets({ q = "", category = "" } = {}) {
  const params = new URLSearchParams();
  if (q) params.append("q", q);
  if (category && category !== "All") params.append("category", category);

  const response = await fetch(`${BASE_URL}/datasets?${params.toString()}`);
  return handleResponse(response);
}

export async function fetchDatasetById(id) {
  const response = await fetch(`${BASE_URL}/datasets/${id}`);
  return handleResponse(response);
}
