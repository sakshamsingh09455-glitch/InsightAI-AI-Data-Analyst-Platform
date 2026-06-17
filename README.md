# InsightAI — AI-Powered Data Analyst Platform

InsightAI is a full-stack AI analytics platform where users upload CSV, Excel, or JSON datasets, ask business questions in plain English, and receive SQL, charts, insights, data-quality checks, dashboard layouts, and forecasting-ready outputs.

## Live Demo

Local demo:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`

## Screenshots

Add screenshots to `/screenshots` after running the app:

- Analyst workspace
- Dataset profile
- Auto-generated chart
- Dashboard builder

## Architecture Diagram

```mermaid
flowchart LR
  UI["Next.js + TypeScript"] --> API["FastAPI"]
  API --> AI["AI Orchestration"]
  AI --> SQL["SQL Generator + Validator"]
  SQL --> Duck["DuckDB"]
  API --> ML["Forecasting + Anomaly Detection"]
  API --> PG["PostgreSQL Metadata"]
  UI --> Charts["Recharts"]
```

## Tech Stack

- Frontend: Next.js, TypeScript, Tailwind CSS, Recharts, TanStack-style table patterns
- Backend: FastAPI, Python, DuckDB, Pandas, SQLAlchemy-ready structure
- AI/ML: Structured JSON contracts for SQL, chart selection, insights, forecasting jobs
- DevOps: Docker Compose, PostgreSQL, Redis

## Features

- Upload CSV, Excel, and JSON datasets
- Automatic schema detection and data preview
- Missing value, duplicate, and outlier profiling
- Natural-language business question interface
- SQL generation, validation-ready orchestration, and DuckDB execution
- Automatic chart recommendation
- Dashboard builder scaffolding
- Data cleaning and forecasting endpoints
- Professional multi-page analyst UI

## AI Workflow

1. Build schema context from uploaded data.
2. Convert the user question into a structured SQL plan.
3. Validate query shape before execution.
4. Execute in DuckDB.
5. Choose chart type from result columns.
6. Explain the result in simple business language.
7. Suggest follow-up questions.

The MVP includes deterministic SQL generation heuristics so the app works without an API key. Drop an LLM provider into `backend/app/ai/sql_generator.py` to use OpenAI Structured Outputs in production.

## Database Schema

Core tables planned for production:

```txt
users
workspaces
datasets
dataset_columns
queries
query_results
dashboards
dashboard_widgets
cleaning_jobs
forecast_jobs
ai_chat_history
shared_links
audit_logs
```

## API Documentation

See [api-docs.md](./api-docs.md) and the generated FastAPI docs at `http://localhost:8000/docs`.

## Setup Instructions

### Docker

```bash
cp .env.example .env
docker compose up --build
```

### Manual Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Manual Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

```txt
OPENAI_API_KEY=
NEXT_PUBLIC_API_URL=http://localhost:8000
DATABASE_URL=postgresql+psycopg://insight:insight@localhost:5432/insightai
```

## Future Improvements

- JWT auth and team workspaces
- PostgreSQL metadata persistence
- OpenAI Structured Outputs implementation
- SQL repair loop with execution feedback
- Drag-and-drop dashboard canvas
- PDF export and share links
- Celery-backed cleaning and forecasting jobs
- Apache Superset embedding
- Role-based access control and audit logs

## Resume Line

**InsightAI — AI-Powered Data Analyst Platform**  
Built a full-stack AI analytics platform that allows users to upload datasets, ask natural-language business questions, generate SQL queries, create dashboards, perform data cleaning, and run forecasting models using FastAPI, Next.js, PostgreSQL, DuckDB, and LLM APIs.

