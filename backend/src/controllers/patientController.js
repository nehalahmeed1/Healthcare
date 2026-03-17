import { createPatient, getPatientById, getPatients, getPatientScans } from '../models/patientModel.js';
import { validatePatientPayload } from '../services/validationService.js';
import { createHttpError } from '../utils/httpError.js';

export async function listPatients(req, res, next) {
  try {
    const patients = await getPatients();
    res.json(patients);
  } catch (error) {
    next(error);
  }
}

export async function addPatient(req, res, next) {
  try {
    const patient = await createPatient(validatePatientPayload(req.body));
    res.status(201).json(patient);
  } catch (error) {
    next(error);
  }
}

export async function listPatientScans(req, res, next) {
  try {
    const patient = await getPatientById(req.params.id);
    if (!patient) {
      throw createHttpError(404, 'Patient not found');
    }

    const scans = await getPatientScans(req.params.id);
    res.json(scans);
  } catch (error) {
    next(error);
  }
}
