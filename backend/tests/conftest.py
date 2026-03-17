import os
from pathlib import Path

import pytest
from fastapi.testclient import TestClient


@pytest.fixture()
def client(tmp_path: Path):
    os.environ["DATABASE_PATH"] = str(tmp_path / "test_scans.db")

    from app.main import create_app

    app = create_app()
    with TestClient(app) as test_client:
        yield test_client
