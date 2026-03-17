import { getAdminOverview } from '../models/scanModel.js';
import { getPatients } from '../models/patientModel.js';

export async function overview(req, res, next) {
  try {
    const [riskBreakdown, patients] = await Promise.all([getAdminOverview(), getPatients()]);
    res.json({
      riskBreakdown,
      patients: patients.length,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
}
