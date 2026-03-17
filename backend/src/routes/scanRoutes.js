import { Router } from 'express';
import { analyzeScan, getScan, listScans, saveScan } from '../controllers/scanController.js';

const router = Router();

router.get('/', listScans);
router.get('/:id', getScan);
router.post('/analyze', analyzeScan);
router.post('/', saveScan);

export default router;
