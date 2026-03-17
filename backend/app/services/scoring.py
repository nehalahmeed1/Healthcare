from typing import Any, Dict, List


class RiskScoringService:
    """Encapsulates the heuristic triage logic used by the API."""

    def analyze(self, temperature: float, symptoms: List[str]) -> Dict[str, Any]:
        symptom_set = {symptom.strip().lower() for symptom in symptoms if symptom.strip()}
        risk_score = 0
        reasons: List[str] = []

        if temperature >= 39.0:
            risk_score += 3
            reasons.append("High body temperature detected.")
        elif temperature >= 37.5:
            risk_score += 2
            reasons.append("Elevated body temperature detected.")
        elif temperature < 35.5:
            risk_score += 2
            reasons.append("Low body temperature detected.")

        symptom_weights = {
            "shortness of breath": 2,
            "cough": 1,
            "fatigue": 1,
            "headache": 1,
            "chills": 1,
        }
        matched = sorted(symptom_set.intersection(symptom_weights.keys()))
        if matched:
            risk_score += min(sum(symptom_weights[item] for item in matched), 3)
            reasons.append(f"Reported symptoms: {', '.join(matched)}.")

        if risk_score >= 5:
            status = "High Risk"
            recommendation = "Seek medical guidance soon and monitor symptoms closely."
        elif risk_score >= 3:
            status = "Moderate Risk"
            recommendation = "Rest, hydrate, and rescan if symptoms persist."
        else:
            status = "Low Risk"
            recommendation = "Current reading looks stable. Continue regular monitoring."

        if not reasons:
            reasons.append("No major abnormalities detected in the scan.")

        return {
            "status": status,
            "risk_score": risk_score,
            "recommendation": recommendation,
            "summary": " ".join(reasons),
        }
