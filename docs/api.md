# API Reference

Base URL: `http://localhost:4000/api`

## Health
- `GET /health`

## Dashboard
- `GET /dashboard/summary`

## Patients
- `GET /patients`
- `POST /patients`
- `GET /patients/:id/scans`

## Scans
- `GET /scans?date=2026-03-16&risk=High%20Risk&minTemperature=37.5`
- `GET /scans/:id`
- `POST /scans/analyze`
- `POST /scans`

### Analyze Request
```json
{
  "temperature": 38.7,
  "symptoms": ["fever", "cough", "fatigue"]
}
```

### Analyze Response
```json
{
  "risk": "High Risk",
  "recommendation": "Immediate clinical review recommended.",
  "symptomScore": 3
}
```

### Save Scan Request
```json
{
  "patientId": "uuid",
  "temperature": 38.7,
  "symptoms": ["fever", "cough"]
}
```

## Admin
- `GET /admin/overview`
