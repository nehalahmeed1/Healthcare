from fastapi import APIRouter, status

from app.repositories.scans import ScanRepository
from app.schemas.scan import ScanRequest, ScanResponse
from app.services.scoring import RiskScoringService


router = APIRouter()
repository = ScanRepository()
scoring_service = RiskScoringService()


@router.get("/health", tags=["Health"])
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@router.post("/scan", response_model=ScanResponse, status_code=status.HTTP_200_OK, tags=["Scans"])
def create_scan(payload: ScanRequest) -> dict:
    analysis = scoring_service.analyze(payload.temperature, payload.symptoms)
    created = repository.create(
        {
            "patient_name": payload.patient_name,
            "temperature": payload.temperature,
            "symptoms": ", ".join(payload.symptoms),
            "status": analysis["status"],
            "risk_score": analysis["risk_score"],
            "summary": analysis["summary"],
            "recommendation": analysis["recommendation"],
        }
    )

    return {
        "id": created["id"],
        "patient_name": created["patient_name"],
        "temperature": created["temperature"],
        "symptoms": payload.symptoms,
        "status": created["status"],
        "risk_score": created["risk_score"],
        "summary": created["summary"],
        "recommendation": created["recommendation"],
        "created_at": created["created_at"],
    }


@router.get("/history", response_model=list[ScanResponse], tags=["Scans"])
def get_history() -> list[dict]:
    history = []
    for row in repository.list_all():
        history.append(
            {
                "id": row["id"],
                "patient_name": row["patient_name"],
                "temperature": row["temperature"],
                "symptoms": [item.strip() for item in row["symptoms"].split(",") if item.strip()],
                "status": row["status"],
                "risk_score": row["risk_score"],
                "summary": row["summary"],
                "recommendation": row["recommendation"],
                "created_at": row["created_at"],
            }
        )
    return history
