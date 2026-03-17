from app.services.scoring import RiskScoringService


# Compatibility wrapper for earlier imports.
def analyze_scan(temperature: float, symptoms: list[str]):
    return RiskScoringService().analyze(temperature, symptoms)
