from __future__ import annotations

from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd

from app.models import ColumnProfile, DatasetProfile


def read_dataset(path: Path) -> pd.DataFrame:
    suffix = path.suffix.lower()
    if suffix == ".csv":
        return pd.read_csv(path)
    if suffix in {".xlsx", ".xls"}:
        return pd.read_excel(path)
    if suffix == ".json":
        return pd.read_json(path)
    raise ValueError("Unsupported file type. Upload CSV, Excel, or JSON.")


def dataframe_preview(df: pd.DataFrame, limit: int = 25) -> list[dict[str, Any]]:
    clean = df.head(limit).replace({np.nan: None})
    return clean.to_dict(orient="records")


def profile_dataframe(df: pd.DataFrame) -> DatasetProfile:
    duplicate_rows = int(df.duplicated().sum())
    columns: list[ColumnProfile] = []

    for name in df.columns:
        series = df[name]
        missing_count = int(series.isna().sum())
        outlier_count = 0

        if pd.api.types.is_numeric_dtype(series):
            numeric = series.dropna()
            if not numeric.empty:
                q1 = numeric.quantile(0.25)
                q3 = numeric.quantile(0.75)
                iqr = q3 - q1
                if iqr > 0:
                    outlier_count = int(((numeric < q1 - 1.5 * iqr) | (numeric > q3 + 1.5 * iqr)).sum())

        sample_values = series.dropna().astype(str).head(5).tolist()
        columns.append(
            ColumnProfile(
                name=str(name),
                dtype=str(series.dtype),
                missing_count=missing_count,
                missing_percent=round((missing_count / max(len(df), 1)) * 100, 2),
                unique_count=int(series.nunique(dropna=True)),
                sample_values=sample_values,
                outlier_count=outlier_count,
            )
        )

    missing_penalty = sum(column.missing_percent for column in columns) / max(len(columns), 1)
    duplicate_penalty = (duplicate_rows / max(len(df), 1)) * 100
    outlier_penalty = min(sum(column.outlier_count for column in columns) / max(len(df), 1) * 20, 15)
    quality_score = max(0, min(100, round(100 - missing_penalty - duplicate_penalty - outlier_penalty)))

    recommendations = build_recommendations(df, columns, duplicate_rows)
    return DatasetProfile(
        row_count=int(len(df)),
        column_count=int(len(df.columns)),
        duplicate_rows=duplicate_rows,
        quality_score=quality_score,
        columns=columns,
        recommendations=recommendations,
    )


def build_recommendations(df: pd.DataFrame, columns: list[ColumnProfile], duplicate_rows: int) -> list[str]:
    recommendations: list[str] = []
    numeric_columns = [column.name for column in columns if "int" in column.dtype or "float" in column.dtype]
    date_columns = [column.name for column in columns if "date" in column.name.lower() or "time" in column.name.lower()]

    if date_columns and numeric_columns:
        recommendations.append(f"Analyze {numeric_columns[0]} trend over {date_columns[0]}.")
    if numeric_columns:
        recommendations.append(f"Rank categories by total {numeric_columns[0]}.")
    high_missing = [column.name for column in columns if column.missing_percent >= 10]
    if high_missing:
        recommendations.append(f"Review missing values in {', '.join(high_missing[:3])}.")
    if duplicate_rows:
        recommendations.append(f"Remove or inspect {duplicate_rows} duplicate rows.")

    recommendations.append("Ask InsightAI for the strongest drivers, anomalies, and follow-up segments.")
    return recommendations[:5]

