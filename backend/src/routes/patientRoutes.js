import { Router } from 'express';
import { addPatient, listPatients, listPatientScans } from '../controllers/patientController.js';

const router = Router();

router.get('/', listPatients);
router.post('/', addPatient);
router.get('/:id/scans', listPatientScans);

export default router;
