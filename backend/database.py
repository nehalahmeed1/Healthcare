from app.db.database import init_db
from app.repositories.scans import ScanRepository


_repository = ScanRepository()


# Compatibility wrappers for earlier imports.
def insert_scan(scan: dict) -> int:
    return int(_repository.create(scan)["id"])


def fetch_scans() -> list[dict]:
    return _repository.list_all()
