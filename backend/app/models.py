from __future__ import annotations

from typing import Any, Literal, Optional

from pydantic import BaseModel, Field


class ColumnProfile(BaseModel):
    name: str
    dtype: str
    missing_count: int
    missing_percent: float
    unique_count: int
    sample_values: list[Any]
    outlier_count: int = 0


class DatasetProfile(BaseModel):
    row_count: int
    column_count: int
    duplicate_rows: int
    quality_score: int
    columns: list[ColumnProfile]
    recommendations: list[str]


class Dataset(BaseModel):
    id: str
    name: str
    filename: str
    file_type: str
    profile: DatasetProfile
    preview: list[dict[str, Any]]


class QueryRequest(BaseModel):
    dataset_id: str
    question: str = Field(min_length=2)


class SqlRequest(QueryRequest):
    pass


class ChartSpec(BaseModel):
    chart_type: Literal["bar", "line", "pie", "area", "scatter", "kpi", "table"]
    x_axis: Optional[str] = None
    y_axis: Optional[str] = None
    insight: str


class QueryResponse(BaseModel):
    sql: str
    columns: list[str]
    rows: list[dict[str, Any]]
    chart: ChartSpec
    explanation: str
    follow_up_questions: list[str]
