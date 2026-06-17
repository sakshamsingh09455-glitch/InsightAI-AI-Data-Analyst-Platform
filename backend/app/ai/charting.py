from __future__ import annotations

from typing import Any

from app.models import ChartSpec


def recommend_chart(columns: list[str], rows: list[dict[str, Any]], question: str) -> ChartSpec:
    if not rows:
        return ChartSpec(chart_type="table", insight="The query returned no rows for the selected dataset.")

    numeric_columns = []
    for column in columns:
        if isinstance(rows[0].get(column), (int, float)):
            numeric_columns.append(column)

    if len(columns) == 1 or (len(numeric_columns) == len(columns) and len(rows) == 1):
        metric = numeric_columns[0] if numeric_columns else columns[0]
        return ChartSpec(chart_type="kpi", y_axis=metric, insight=f"{metric} is the headline metric for this result.")

    x_axis = next((column for column in columns if column not in numeric_columns), columns[0])
    y_axis = numeric_columns[0] if numeric_columns else columns[-1]
    question_l = question.lower()

    if "month" in question_l or "trend" in question_l or "time" in question_l or "forecast" in question_l:
        chart_type = "line"
    elif len(rows) <= 6 and any(word in question_l for word in ["share", "percent", "distribution"]):
        chart_type = "pie"
    elif len(numeric_columns) >= 2 and any(word in question_l for word in ["relationship", "correlation", "scatter"]):
        chart_type = "scatter"
    else:
        chart_type = "bar"

    top = rows[0]
    insight = f"{top.get(x_axis, 'The first segment')} leads by {y_axis} in the returned result."
    return ChartSpec(chart_type=chart_type, x_axis=x_axis, y_axis=y_axis, insight=insight)


def explain_result(columns: list[str], rows: list[dict[str, Any]], chart: ChartSpec) -> str:
    if not rows:
        return "No matching records were found. Try broadening the question or checking filters."
    if chart.chart_type == "kpi":
        metric = chart.y_axis or columns[0]
        return f"The query produced a KPI result for {metric}: {rows[0].get(metric)}."
    return f"The result is best read as a {chart.chart_type} chart. {chart.insight}"


def follow_ups(columns: list[str]) -> list[str]:
    segment = columns[0] if columns else "segment"
    metric = columns[-1] if columns else "metric"
    return [
        f"Which {segment} changed the most compared with the prior period?",
        f"What are the top drivers behind {metric}?",
        "Are there anomalies or outliers worth investigating?",
    ]

