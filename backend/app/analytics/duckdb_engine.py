from __future__ import annotations

from pathlib import Path
from typing import Any

import duckdb
import pandas as pd
import sqlparse

from app.analytics.profiling import read_dataset


def sanitize_sql(sql: str) -> str:
    parsed = sqlparse.parse(sql)
    if not parsed:
        raise ValueError("SQL could not be parsed.")

    statement = parsed[0]
    command = statement.get_type().upper()
    if command != "SELECT":
        raise ValueError("Only SELECT queries are allowed.")
    return sql.strip().rstrip(";")


def execute_query(path: Path, sql: str, limit: int = 500) -> tuple[list[str], list[dict[str, Any]]]:
    df = read_dataset(path)
    clean_sql = sanitize_sql(sql)
    con = duckdb.connect(database=":memory:")
    con.register("dataset", df)
    limited_sql = f"SELECT * FROM ({clean_sql}) AS result LIMIT {limit}"
    result = con.execute(limited_sql).fetchdf()
    result = result.where(pd.notnull(result), None)
    return list(result.columns), result.to_dict(orient="records")

