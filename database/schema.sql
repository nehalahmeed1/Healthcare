CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(120) NOT NULL,
    age INTEGER NOT NULL CHECK (age > 0),
    gender VARCHAR(20) NOT NULL CHECK (gender IN ('Female', 'Male', 'Other')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS scans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    temperature NUMERIC(4,1) NOT NULL CHECK (temperature BETWEEN 34.0 AND 43.0),
    symptoms TEXT[] NOT NULL DEFAULT '{}',
    risk VARCHAR(20) NOT NULL CHECK (risk IN ('Normal', 'Monitor', 'High Risk')),
    recommendation TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_patients_name ON patients(name);
CREATE INDEX IF NOT EXISTS idx_scans_patient_id ON scans(patient_id);
CREATE INDEX IF NOT EXISTS idx_scans_risk ON scans(risk);
CREATE INDEX IF NOT EXISTS idx_scans_created_at ON scans(created_at DESC);
