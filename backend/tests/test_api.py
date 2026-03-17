def test_health_endpoint(client) -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_create_scan_returns_analysis(client) -> None:
    response = client.post(
        "/scan",
        json={
            "patient_name": "Riya",
            "temperature": 38.7,
            "symptoms": ["cough", "fatigue"],
        },
    )

    payload = response.json()
    assert response.status_code == 200
    assert payload["patient_name"] == "Riya"
    assert payload["status"] in {"Moderate Risk", "High Risk"}
    assert payload["risk_score"] >= 3


def test_history_returns_created_scan(client) -> None:
    client.post(
        "/scan",
        json={
            "patient_name": "Karan",
            "temperature": 36.8,
            "symptoms": ["headache"],
        },
    )

    response = client.get("/history")
    payload = response.json()

    assert response.status_code == 200
    assert len(payload) == 1
    assert payload[0]["patient_name"] == "Karan"
