from dataclasses import dataclass
import os
from pathlib import Path


@dataclass(frozen=True)
class Settings:
    app_name: str = "Thermal Health Scanner API"
    app_version: str = "2.0.0"
    debug: bool = os.getenv("DEBUG", "false").lower() == "true"
    database_path: str = os.getenv(
        "DATABASE_PATH",
        str(Path(__file__).resolve().parents[2] / "scans.db"),
    )
    allowed_origins: tuple[str, ...] = ("*",)


settings = Settings()
