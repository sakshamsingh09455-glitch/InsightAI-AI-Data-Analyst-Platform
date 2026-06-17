# InsightAI System Design

InsightAI is designed as a modular analytics platform: a Next.js analyst workspace talks to a FastAPI backend that profiles uploaded files, registers them in DuckDB, generates SQL, executes queries, recommends charts, and prepares dashboards.

```mermaid
flowchart TD
  A["Next.js Analyst Workspace"] --> B["FastAPI API Layer"]
  B --> C["AI Orchestration"]
  C --> D["SQL Generator + Validator"]
  B --> E["Dataset Profiler"]
  D --> F["DuckDB Analytics Engine"]
  B --> G["Chart + Insight Engine"]
  B --> H["ML Forecasting Jobs"]
  B --> I["PostgreSQL Metadata Store"]
  H --> J["Redis + Celery Workers"]
```

## MVP Flow

1. User uploads CSV, Excel, or JSON.
2. Backend stores the source file and profiles columns, missing values, duplicates, and outlier candidates.
3. User asks a natural-language question.
4. AI orchestration generates SQL from schema context.
5. DuckDB executes the SQL against the uploaded dataset.
6. Result rows are returned with a chart recommendation and plain-English insight.

## Production Notes

- Use PostgreSQL for user, workspace, dataset, query, dashboard, and job metadata.
- Keep uploaded raw and cleaned files in S3-compatible storage.
- Use DuckDB for fast file analytics and PostgreSQL for connected operational databases.
- Run forecasting, profiling, cleaning, and dashboard generation as Celery jobs for large datasets.
- Enforce tenant boundaries at every API route with workspace-scoped authorization.

