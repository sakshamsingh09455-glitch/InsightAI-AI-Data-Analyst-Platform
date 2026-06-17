# InsightAI API Documentation

Base URL: `http://localhost:8000`

## Auth

- `POST /auth/register`
- `POST /auth/login`

The MVP ships route placeholders for auth so the frontend can be wired while full JWT auth is added.

## Datasets

### `POST /datasets/upload`

Upload a CSV, Excel, or JSON file.

Response includes dataset id, detected schema, preview rows, quality score, and recommended analyses.

### `GET /datasets`

List uploaded datasets.

### `GET /datasets/{dataset_id}`

Get dataset metadata, preview, and profile.

### `GET /datasets/{dataset_id}/schema`

Get column-level schema details.

### `DELETE /datasets/{dataset_id}`

Delete dataset metadata and local file.

## AI Querying

### `POST /ai/query`

```json
{
  "dataset_id": "uuid",
  "question": "Show total sales by month"
}
```

Returns generated SQL, result rows, columns, chart recommendation, explanation, and follow-up questions.

### `POST /ai/generate-sql`

Generate SQL without executing it.

### `POST /ai/explain-result`

Explain a SQL result payload in business language.

### `POST /ai/suggest-insights`

Suggest high-value follow-up analyses for a dataset.

## Charts, Dashboards, Cleaning, Forecasts

- `POST /charts/generate`
- `POST /dashboards/create`
- `GET /dashboards/{dashboard_id}`
- `POST /data/clean`
- `POST /forecast/run`
- `GET /jobs/{job_id}/status`

