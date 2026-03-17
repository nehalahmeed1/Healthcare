import { query } from '../config/db.js';

export async function getScans(filters = {}) {
  const conditions = [];
  const values = [];

  if (filters.date) {
    values.push(filters.date);
    conditions.push(`DATE(s.created_at) = $${values.length}`);
  }

  if (filters.risk) {
    values.push(filters.risk);
    conditions.push(`s.risk = $${values.length}`);
  }

  if (filters.minTemperature) {
    values.push(Number(filters.minTemperature));
    conditions.push(`s.temperature >= $${values.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const sql = `
    SELECT s.*, p.name AS patient_name, p.age, p.gender
    FROM scans s
    INNER JOIN patients p ON p.id = s.patient_id
    ${where}
    ORDER BY s.created_at DESC
  `;
  const { rows } = await query(sql, values);
  return rows;
}

export async function getScanById(scanId) {
  const sql = `
    SELECT s.*, p.name AS patient_name, p.age, p.gender
    FROM scans s
    INNER JOIN patients p ON p.id = s.patient_id
    WHERE s.id = $1
  `;
  const { rows } = await query(sql, [scanId]);
  return rows[0];
}

export async function createScan({ patientId, temperature, symptoms, risk, recommendation }) {
  const sql = `
    INSERT INTO scans (patient_id, temperature, symptoms, risk, recommendation)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;
  const { rows } = await query(sql, [patientId, temperature, symptoms, risk, recommendation]);
  return rows[0];
}

export async function getDashboardSummary() {
  const [totalPatients, totalScans, highRiskCount, monitoredToday, recentScans] = await Promise.all([
    query('SELECT COUNT(*)::int AS count FROM patients'),
    query('SELECT COUNT(*)::int AS count FROM scans'),
    query("SELECT COUNT(*)::int AS count FROM scans WHERE risk = 'High Risk'"),
    query("SELECT COUNT(*)::int AS count FROM scans WHERE risk = 'Monitor' AND DATE(created_at) = CURRENT_DATE"),
    query(`
      SELECT s.id, p.name AS patient_name, s.temperature, s.symptoms, s.risk, s.created_at
      FROM scans s
      INNER JOIN patients p ON p.id = s.patient_id
      ORDER BY s.created_at DESC
      LIMIT 5
    `),
  ]);

  return {
    metrics: {
      totalPatients: totalPatients.rows[0].count,
      totalScans: totalScans.rows[0].count,
      highRiskCount: highRiskCount.rows[0].count,
      monitoredToday: monitoredToday.rows[0].count,
    },
    recentScans: recentScans.rows,
  };
}

export async function getAdminOverview() {
  const sql = `
    SELECT risk, COUNT(*)::int AS total
    FROM scans
    GROUP BY risk
  `;
  const { rows } = await query(sql);
  return rows;
}
