from __future__ import annotations

from pathlib import Path
from typing import Any

from app.models import Dataset


class DatasetStore:
    def __init__(self) -> None:
        self._datasets: dict[str, Dataset] = {}
        self._paths: dict[str, Path] = {}

    def add(self, dataset: Dataset, path: Path) -> None:
        self._datasets[dataset.id] = dataset
        self._paths[dataset.id] = path

    def list(self) -> list[Dataset]:
        return list(self._datasets.values())

    def get(self, dataset_id: str) -> Dataset | None:
        return self._datasets.get(dataset_id)

    def path_for(self, dataset_id: str) -> Path | None:
        return self._paths.get(dataset_id)

    def delete(self, dataset_id: str) -> bool:
        dataset = self._datasets.pop(dataset_id, None)
        path = self._paths.pop(dataset_id, None)
        if path and path.exists():
            path.unlink()
        return dataset is not None


store = DatasetStore()

