from __future__ import annotations

import re

from app.models import DatasetProfile


def generate_sql(question: str, profile: DatasetProfile) -> str:
    """Deterministic MVP SQL generator. Replace with LLM structured outputs in production."""
    question_l = question.lower()
    columns = [column.name for column in profile.columns]
    numeric_columns = [column.name for column in profile.columns if "int" in column.dtype or "float" in column.dtype]
    text_columns = [column.name for column in profile.columns if column.name not in numeric_columns]
    date_columns = [column.name for column in profile.columns if re.search("date|month|time|year", column.name, re.I)]

    metric = pick_column(question_l, numeric_columns) or first_like(numeric_columns, ["sales", "revenue", "profit", "amount", "total"]) or (numeric_columns[0] if numeric_columns else None)
    dimension = pick_column(question_l, text_columns) or first_like(text_columns, ["category", "region", "product", "segment", "customer"])
    date_column = pick_column(question_l, date_columns) or (date_columns[0] if date_columns else None)

    if "count" in question_l or "orders" in question_l and not metric:
        if dimension:
            return f'SELECT "{dimension}", COUNT(*) AS total_count FROM dataset GROUP BY "{dimension}" ORDER BY total_count DESC'
        return "SELECT COUNT(*) AS total_count FROM dataset"

    if any(word in question_l for word in ["month", "trend", "over time", "forecast"]) and date_column and metric:
        return (
            f"SELECT date_trunc('month', CAST(\"{date_column}\" AS DATE)) AS month, "
            f'SUM("{metric}") AS total_{safe_alias(metric)} FROM dataset GROUP BY month ORDER BY month'
        )

    if any(word in question_l for word in ["highest", "top", "best", "rank"]) and dimension and metric:
        return (
            f'SELECT "{dimension}", SUM("{metric}") AS total_{safe_alias(metric)} '
            f'FROM dataset GROUP BY "{dimension}" ORDER BY total_{safe_alias(metric)} DESC'
        )

    if any(word in question_l for word in ["average", "avg", "mean"]) and dimension and metric:
        return (
            f'SELECT "{dimension}", AVG("{metric}") AS avg_{safe_alias(metric)} '
            f'FROM dataset GROUP BY "{dimension}" ORDER BY avg_{safe_alias(metric)} DESC'
        )

    if dimension and metric:
        return (
            f'SELECT "{dimension}", SUM("{metric}") AS total_{safe_alias(metric)} '
            f'FROM dataset GROUP BY "{dimension}" ORDER BY total_{safe_alias(metric)} DESC'
        )

    if metric:
        return f'SELECT SUM("{metric}") AS total_{safe_alias(metric)}, AVG("{metric}") AS avg_{safe_alias(metric)} FROM dataset'

    selected = ", ".join(f'"{column}"' for column in columns[:8])
    return f"SELECT {selected} FROM dataset LIMIT 50"


def pick_column(question: str, columns: list[str]) -> str | None:
    for column in columns:
        if column.lower() in question:
            return column
    return None


def first_like(columns: list[str], needles: list[str]) -> str | None:
    for needle in needles:
        for column in columns:
            if needle in column.lower():
                return column
    return None


def safe_alias(name: str) -> str:
    return re.sub(r"[^a-zA-Z0-9_]+", "_", name.strip().lower()).strip("_") or "value"

