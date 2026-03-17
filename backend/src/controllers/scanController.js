import { getPatientById } from '../models/patientModel.js';
import { createScan, getScanById, getScans } from '../models/scanModel.js';
import { analyzeTriage } from '../services/triageService.js';
import { validateAnalyzePayload, validateScanPayload } from '../services/validationService.js';
import { createHttpError } from '../utils/httpError.js';

export async function listScans(req, res, next) {
  try {
    const scans = await getScans(req.query);
    res.json(scans);
  } catch (error) {
    next(error);
  }
}

export async function getScan(req, res, next) {
  try {
    const scan = await getScanById(req.params.id);
    if (!scan) {
      return res.status(404).json({ message: 'Scan not found' });
    }
    res.json(scan);
  } catch (error) {
    next(error);
  }
}

export async function analyzeScan(req, res, next) {
  try {
    const { temperature, symptoms } = validateAnalyzePayload(req.body);
    const result = analyzeTriage(temperature, symptoms);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function saveScan(req, res, next) {
  try {
    const { patientId, temperature, symptoms } = validateScanPayload(req.body);
    const patient = await getPatientById(patientId);
    if (!patient) {
      throw createHttpError(404, 'Selected patient was not found.');
    }

    const triage = analyzeTriage(temperature, symptoms);
    const scan = await createScan({
      patientId,
      temperature,
      symptoms,
      risk: triage.risk,
      recommendation: triage.recommendation,
    });
    res.status(201).json({ ...scan, triage, patient_name: patient.name });
  } catch (error) {
    next(error);
  }
}
