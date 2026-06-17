import type { Dataset, QueryResponse } from "@/lib/types";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function uploadDataset(file: File): Promise<Dataset> {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch(`${API_URL}/datasets/upload`, {
    method: "POST",
    body: formData
  });
  return parseResponse(response);
}

export async function fetchDatasets(): Promise<Dataset[]> {
  const response = await fetch(`${API_URL}/datasets`, { cache: "no-store" });
  return parseResponse(response);
}

export async function askQuestion(datasetId: string, question: string): Promise<QueryResponse> {
  const response = await fetch(`${API_URL}/ai/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dataset_id: datasetId, question })
  });
  return parseResponse(response);
}

async function parseResponse<T>(response: Response): Promise<T> {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.detail || "Request failed");
  }
  return payload as T;
}

