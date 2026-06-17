from app.ai.sql_generator import generate_sql
from app.models import ColumnProfile, DatasetProfile


def test_generates_monthly_sales_query():
    profile = DatasetProfile(
        row_count=3,
        column_count=3,
        duplicate_rows=0,
        quality_score=98,
        recommendations=[],
        columns=[
            ColumnProfile(name="order_date", dtype="object", missing_count=0, missing_percent=0, unique_count=3, sample_values=[]),
            ColumnProfile(name="region", dtype="object", missing_count=0, missing_percent=0, unique_count=2, sample_values=[]),
            ColumnProfile(name="sales", dtype="float64", missing_count=0, missing_percent=0, unique_count=3, sample_values=[]),
        ],
    )

    sql = generate_sql("Show total sales by month", profile)

    assert "date_trunc" in sql
    assert '"sales"' in sql

