from functools import lru_cache
from pathlib import Path

from pydantic import BaseModel


class Settings(BaseModel):
    app_name: str = "InsightAI API"
    upload_dir: Path = Path("uploads")
    max_preview_rows: int = 25
    max_query_rows: int = 500


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    return settings

