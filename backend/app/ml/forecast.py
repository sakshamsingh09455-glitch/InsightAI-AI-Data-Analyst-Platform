from __future__ import annotations

from uuid import uuid4


def create_forecast_job(dataset_id: str, horizon: int = 6) -> dict[str, str | int]:
    return {
        "job_id": str(uuid4()),
        "dataset_id": dataset_id,
        "status": "queued",
        "horizon": horizon,
        "message": "Forecast job queued. Connect Celery/Prophet or ARIMA for production execution.",
    }

