from datetime import datetime, timezone
from typing import Any, Dict, List

from app.db.database import get_connection


class ScanRepository:
    def create(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        created_at = datetime.now(timezone.utc).isoformat()
        with get_connection() as conn:
            cursor = conn.execute(
                """
                INSERT INTO scans (
                    patient_name, temperature, symptoms, status, risk_score,
                    summary, recommendation, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    payload["patient_name"],
                    payload["temperature"],
                    payload["symptoms"],
                    payload["status"],
                    payload["risk_score"],
                    payload["summary"],
                    payload["recommendation"],
                    created_at,
                ),
            )
            conn.commit()

        return {**payload, "id": int(cursor.lastrowid), "created_at": created_at}

    def list_all(self) -> List[Dict[str, Any]]:
        with get_connection() as conn:
            rows = conn.execute(
                "SELECT * FROM scans ORDER BY datetime(created_at) DESC, id DESC"
            ).fetchall()
        return [dict(row) for row in rows]
