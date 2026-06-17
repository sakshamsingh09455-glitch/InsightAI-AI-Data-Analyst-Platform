from __future__ import annotations

from pathlib import Path
from uuid import uuid4

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.ai.charting import explain_result, follow_ups, recommend_chart
from app.ai.sql_generator import generate_sql
from app.analytics.duckdb_engine import execute_query
from app.analytics.profiling import dataframe_preview, profile_dataframe, read_dataset
from app.analytics.storage import store
from app.config import get_settings
from app.ml.forecast import create_forecast_job
from app.models import Dataset, QueryRequest, QueryResponse, SqlRequest

router = APIRouter()


@router.post("/auth/register")
def register() -> dict[str, str]:
    return {"status": "placeholder", "message": "JWT registration will be added in the auth milestone."}


@router.post("/auth/login")
def login() -> dict[str, str]:
    return {"status": "placeholder", "message": "JWT login will be added in the auth milestone."}


@router.post("/datasets/upload", response_model=Dataset)
async def upload_dataset(file: UploadFile = File(...)) -> Dataset:
    settings = get_settings()
    suffix = Path(file.filename or "").suffix.lower()
    if suffix not in {".csv", ".xlsx", ".xls", ".json"}:
        raise HTTPException(status_code=400, detail="Upload CSV, Excel, or JSON files only.")

    dataset_id = str(uuid4())
    filename = f"{dataset_id}{suffix}"
    path = settings.upload_dir / filename
    path.write_bytes(await file.read())

    try:
        df = read_dataset(path)
        profile = profile_dataframe(df)
    except Exception as exc:
        path.unlink(missing_ok=True)
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    dataset = Dataset(
        id=dataset_id,
        name=Path(file.filename or filename).stem,
        filename=file.filename or filename,
        file_type=suffix.replace(".", ""),
        profile=profile,
        preview=dataframe_preview(df, settings.max_preview_rows),
    )
    store.add(dataset, path)
    return dataset


@router.get("/datasets", response_model=list[Dataset])
def list_datasets() -> list[Dataset]:
    return store.list()


@router.get("/datasets/{dataset_id}", response_model=Dataset)
def get_dataset(dataset_id: str) -> Dataset:
    dataset = store.get(dataset_id)
    if not dataset:
        raise HTTPException(status_code=404, detail="Dataset not found.")
    return dataset


@router.get("/datasets/{dataset_id}/schema")
def get_schema(dataset_id: str):
    dataset = get_dataset(dataset_id)
    return {"dataset_id": dataset.id, "columns": dataset.profile.columns}


@router.delete("/datasets/{dataset_id}")
def delete_dataset(dataset_id: str) -> dict[str, bool]:
    deleted = store.delete(dataset_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Dataset not found.")
    return {"deleted": True}


@router.post("/ai/generate-sql")
def generate_sql_endpoint(payload: SqlRequest) -> dict[str, str]:
    dataset = get_dataset(payload.dataset_id)
    return {"sql": generate_sql(payload.question, dataset.profile)}


@router.post("/ai/query", response_model=QueryResponse)
def query_dataset(payload: QueryRequest) -> QueryResponse:
    dataset = get_dataset(payload.dataset_id)
    path = store.path_for(payload.dataset_id)
    if not path:
        raise HTTPException(status_code=404, detail="Dataset file not found.")

    sql = generate_sql(payload.question, dataset.profile)
    try:
        columns, rows = execute_query(path, sql, get_settings().max_query_rows)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"SQL execution failed: {exc}") from exc

    chart = recommend_chart(columns, rows, payload.question)
    return QueryResponse(
        sql=sql,
        columns=columns,
        rows=rows,
        chart=chart,
        explanation=explain_result(columns, rows, chart),
        follow_up_questions=follow_ups(columns),
    )


@router.post("/ai/explain-result")
def explain_result_endpoint(payload: dict) -> dict[str, str]:
    rows = payload.get("rows", [])
    columns = payload.get("columns", [])
    chart = recommend_chart(columns, rows, payload.get("question", ""))
    return {"explanation": explain_result(columns, rows, chart)}


@router.post("/ai/suggest-insights")
def suggest_insights(payload: dict) -> dict[str, list[str]]:
    dataset = get_dataset(payload["dataset_id"])
    return {"suggestions": dataset.profile.recommendations}


@router.post("/charts/generate")
def generate_chart(payload: dict):
    return recommend_chart(payload.get("columns", []), payload.get("rows", []), payload.get("question", ""))


@router.post("/dashboards/create")
def create_dashboard(payload: dict):
    dataset = get_dataset(payload["dataset_id"])
    widgets = [
        {"title": "Revenue KPI", "type": "kpi"},
        {"title": "Monthly trend", "type": "line"},
        {"title": "Top segments", "type": "bar"},
        {"title": "Data quality", "type": "table", "score": dataset.profile.quality_score},
    ]
    return {"dashboard_id": str(uuid4()), "title": payload.get("prompt", "AI Dashboard"), "widgets": widgets}


@router.get("/dashboards/{dashboard_id}")
def get_dashboard(dashboard_id: str):
    return {"dashboard_id": dashboard_id, "status": "ready", "widgets": []}


@router.post("/data/clean")
def clean_data(payload: dict):
    dataset = get_dataset(payload["dataset_id"])
    return {
        "dataset_id": dataset.id,
        "status": "planned",
        "actions": ["remove duplicates", "standardize date columns", "fill missing values with safe defaults"],
    }


@router.post("/forecast/run")
def run_forecast(payload: dict):
    return create_forecast_job(payload["dataset_id"], int(payload.get("horizon", 6)))


@router.get("/jobs/{job_id}/status")
def job_status(job_id: str):
    return {"job_id": job_id, "status": "queued"}

