from datetime import datetime
from typing import List

from pydantic import BaseModel, Field


class ScanRequest(BaseModel):
    patient_name: str = Field(min_length=2, max_length=100)
    temperature: float = Field(ge=30.0, le=45.0)
    symptoms: List[str] = Field(default_factory=list)


class ScanResponse(BaseModel):
    id: int
    patient_name: str
    temperature: float
    symptoms: List[str]
    status: str
    risk_score: int
    summary: str
    recommendation: str
    created_at: datetime
