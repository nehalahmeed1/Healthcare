import { getDashboardSummary } from '../models/scanModel.js';

export async function summary(req, res, next) {
  try {
    const payload = await getDashboardSummary();
    res.json(payload);
  } catch (error) {
    next(error);
  }
}
