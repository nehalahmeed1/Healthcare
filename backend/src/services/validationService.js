import { createHttpError } from '../utils/httpError.js';

const allowedGenders = new Set(['Female', 'Male', 'Other']);

export function normalizeSymptoms(symptoms = []) {
  if (!Array.isArray(symptoms)) {
    throw createHttpError(400, 'Symptoms must be an array.');
  }

  return symptoms
    .map((symptom) => String(symptom).trim())
    .filter(Boolean);
}

export function validateTemperature(temperature) {
  const value = Number(temperature);
  if (!Number.isFinite(value)) {
    throw createHttpError(400, 'Temperature must be a valid number.');
  }

  if (value < 34 || value > 43) {
    throw createHttpError(400, 'Temperature must be between 34 and 43 C.');
  }

  return value;
}

export function validateScanPayload(payload = {}) {
  const patientId = String(payload.patientId || '').trim();
  if (!patientId) {
    throw createHttpError(400, 'A patient must be selected before saving a scan.');
  }

  return {
    patientId,
    temperature: validateTemperature(payload.temperature),
    symptoms: normalizeSymptoms(payload.symptoms),
  };
}

export function validateAnalyzePayload(payload = {}) {
  return {
    temperature: validateTemperature(payload.temperature),
    symptoms: normalizeSymptoms(payload.symptoms),
  };
}

export function validatePatientPayload(payload = {}) {
  const name = String(payload.name || '').trim();
  const age = Number(payload.age);
  const gender = String(payload.gender || '').trim();

  if (name.length < 2) {
    throw createHttpError(400, 'Patient name must be at least 2 characters.');
  }

  if (!Number.isInteger(age) || age <= 0) {
    throw createHttpError(400, 'Age must be a positive whole number.');
  }

  if (!allowedGenders.has(gender)) {
    throw createHttpError(400, 'Gender must be Female, Male, or Other.');
  }

  return { name, age, gender };
}
